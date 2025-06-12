import {ResultSetHeader, RowDataPacket} from "mysql2";
import {Pool} from "mysql2/promise";
import {connectDatabase, toSQLValues} from "../configs/database";
import {RequiredDocument, JobOfferDetails} from "../entities/organization";
import {Ai16Exception} from "../../helpers/types/http-response/ai16-Exception";
import {HttpError} from "../../helpers/types/http-response/http-status";
import {getRecruiterSiren} from "./organization-repository";
import { User } from "../entities/user";

export const canRecruiterAccessToThisOffer = async (offerId: number, email: string | undefined): Promise<boolean> => {
    const connection: Pool = await connectDatabase();
    let rows: (RowDataPacket & { hasAccess: boolean })[] = [];
    let recruiterSiren: (RowDataPacket & { siren: string })[] = [];

    try {
        [recruiterSiren] = await connection.execute<(RowDataPacket & { siren: string })[]>(`
                    SELECT OG.siren
                    FROM organization OG
                             INNER JOIN user U ON U.siren = OG.siren
                    WHERE U.email = ?;
            `, toSQLValues(email)
        );

        if (!recruiterSiren[0].siren)
            throw new Ai16Exception({
                type: HttpError.NOT_FOUND,
                description: "Organization not found",
            });

        [rows] = await connection.execute<(RowDataPacket & { hasAccess: boolean })[]>(`
            SELECT IF(EXISTS (SELECT 1
                              FROM offer O
                                       INNER JOIN jobdescription JD ON O.jobId = JD.id
                              WHERE JD.siren = ?
                                AND O.num = ?), 1, 0) AS hasAccess
        `, toSQLValues(recruiterSiren[0].siren, offerId));

        return rows[0].hasAccess
    } catch (e) {
        throw e;
    }
}

export const getJobRequiredDocumentById = async (jobId: number): Promise<RequiredDocument[]> => {
    const connection: Pool = await connectDatabase();

    try {
        const [documents] = await connection.execute<(RowDataPacket & RequiredDocument)[]>(
            `
            SELECT d.documentName
            FROM jobdescription as j
            INNER JOIN RequiredDocument AS d ON d.jobId = j.id
            WHERE d.jobId = ?
            `, toSQLValues(jobId)
        );

        return documents.map(document => document.documentName);
    } catch (error) {
        throw error;
    }

}

export const getOfferDetailsById = async (offerId: number): Promise<JobOfferDetails | undefined> => {
    const connection: Pool = await connectDatabase();
    let jobOfferDetails: (RowDataPacket & JobOfferDetails)[] = [];

    try {
        [jobOfferDetails] = await connection.execute<(RowDataPacket & JobOfferDetails)[]>(
            `SELECT j.id,
                    j.siren,
                    j.jobName,
                    j.jobType,
                    j.employmentStatus,
                    j.idManager,
                    j.workSchedule,
                    j.jobDescription,
                    j.missions,
                    j.salaryRange,
                    j.salaryPerPeriod,
                    j.salaryUnit,
                    o.name AS 'organizationName', o.headquarters,
                    OO.status,
                    OO.additionalInfo,
                    DATE_FORMAT(OO.validDate, '%d-%m-%Y') AS validDate
             FROM jobdescription as j
                      INNER JOIN organization AS o on j.siren = o.siren
                      INNER JOIN offer OO ON j.id = OO.jobId
             WHERE OO.num = ?;`, toSQLValues(offerId)
        );

        const [documents] = await connection.execute<(RowDataPacket & RequiredDocument)[]>(
            `
                SELECT d.documentName
                FROM jobdescription as j
                         INNER JOIN RequiredDocument AS d ON d.jobId = j.id
                WHERE d.jobId = ?
            `, toSQLValues(jobOfferDetails[0].id)
        );
        jobOfferDetails[0].requiredDocuments = documents.map(document => document.documentName);

    } catch (error) {
        throw error;
    }

    return jobOfferDetails.length > 0 ? jobOfferDetails[0] : undefined;
}

export const createOffer = async ({expirationDate, offerStatus, jobId, otherData}: {
    expirationDate: string;
    offerStatus: string;
    jobId: number;
    otherData: string;
}) => {
    const connection: Pool = await connectDatabase();

    try {
        const [rows] = await connection.query<(RowDataPacket & { count: number })[]>(`
            SELECT COUNT(*) as count
            FROM offer
            WHERE status = ?
              AND validDate = STR_TO_DATE(?, '%Y-%m-%d')
              AND jobId = ?
        `, [offerStatus, expirationDate, jobId]);

        if (rows[0].count > 0) {
            throw new Ai16Exception({
                type: HttpError.CONFLICT,
                description: "L'offre existe déjà"
            });
        }

        await connection.query(`
            INSERT INTO offer (jobId, status, validDate, publishedDate, additionalInfo)
            VALUES (?, ?, STR_TO_DATE(?, '%Y-%m-%d'), NOW(), ?)
        `, toSQLValues(jobId, offerStatus, expirationDate, otherData));

    } catch (e) {
        throw e;
    }
}


export const updateJobOfferDetails = async (parsedId: number, data: any): Promise<JobOfferDetails | undefined> => {
    const connection: Pool = await connectDatabase();

    try {
        await connection.query<ResultSetHeader>(
            `UPDATE jobdescription J JOIN offer O
             ON J.id = O.jobId
                 SET
                     J.jobName = ?, J.jobType = ?, J.employmentStatus = ?, J.workSchedule = ?, J.jobDescription = ?, J.missions = ?, J.salaryRange = ?, J.salaryPerPeriod = ?, J.salaryUnit = ?, O.status = ?, O.validDate = STR_TO_DATE(?, '%d-%m-%Y'), O.additionalInfo = ?
             WHERE O.num = ?`,
            toSQLValues(
                data.jobName,
                data.jobType,
                data.employmentStatus,
                data.workSchedule,
                data.description,
                data.missions,
                parseInt(data.salaryRange),
                data.salaryPerPeriod,
                data.salaryUnit,
                data.offerStatus,
                data.validDate,
                data.additionalInfo,
                parsedId
            )
        );

        const [rows] = await connection.query<(RowDataPacket & { documentName: string })[]>(
            `SELECT documentName
             FROM RequiredDocument RD
                      INNER JOIN jobdescription J ON RD.jobId = J.id
                      INNER JOIN offer O ON J.id = O.jobId
             WHERE O.num = ?`,
            toSQLValues(parsedId)
        );

        const existingNames: string[] = rows.map(r => r.documentName);
        const toAdd: string[] = [...data.documents].filter(docName => !existingNames.includes(docName));
        const toRemove: string[] = existingNames.filter(name => ![...data.documents].includes(name));

        if (toRemove.length > 0)
            await connection.query(
                `DELETE
                RD
                     FROM RequiredDocument RD INNER JOIN jobdescription J ON RD.jobId = J.id
                         INNER JOIN offer O ON J.id = O.jobId
                     WHERE O.num = ? AND RD.documentName IN (
                ${toRemove.map((_: string): string => '?').join(',')}
                )`,
                toSQLValues(parsedId, ...toRemove)
            );

        for (const docName of toAdd)
            await connection.query(
                `INSERT INTO RequiredDocument (jobId, documentName)
                 SELECT J.id, ?
                 FROM jobdescription J
                          INNER JOIN offer O ON J.id = O.jobId
                 WHERE O.num = ?
                   AND NOT EXISTS (SELECT 1
                                   FROM RequiredDocument RD
                                   WHERE RD.jobId = J.id
                                     AND RD.documentName = ?)`
                , toSQLValues(docName, parsedId, docName)
            );

    } catch (error) {
        throw error;
    }

    return;
}

export const deleteOffer = async (offerId: number): Promise<void> => {
    const connection: Pool = await connectDatabase();

    try {
        await connection.query(
            `DELETE
            RD
             FROM RequiredDocument RD
                      INNER JOIN jobdescription JD ON RD.jobId = JD.id
                      INNER JOIN offer O ON JD.id = O.jobId
             WHERE O.num = ?`,
            toSQLValues(offerId)
        );

        const [numberOfferRows] = await connection.query<(RowDataPacket & { jobId: number, amount: number })[]>(`
            SELECT O.jobId, COUNT(*) as amount
            FROM offer O
            WHERE O.jobId = (SELECT OO.jobId
                             FROM offer OO
                             WHERE OO.num = ?)
            GROUP BY O.jobId
        `, toSQLValues(offerId))

        await connection.query(
            `DELETE
             FROM offer
             WHERE num = ?`
            , toSQLValues(offerId)
        );

        if (numberOfferRows[0]?.amount === 1)
            await connection.query(`
                DELETE
                FROM jobdescription
                WHERE id = ?
            `, toSQLValues(numberOfferRows[0]?.jobId));

    } catch (error) {
        throw error;
    }
};

export const createJobDescription = async (data: any, siren: string): Promise<void> => {
    const connection: Pool = await connectDatabase();

    try {
        const [existingJobDescriptions] = await connection.query<(RowDataPacket & { idJobDescription: number })[]>(
            `SELECT id AS idJobDescription
             FROM jobdescription
             WHERE siren = ?
               AND jobName = ?
               AND jobType = ?
               AND employmentStatus = ?`,
            toSQLValues(siren, data.jobName, data.jobType, data.employmentStatus)
        );

        if (existingJobDescriptions.length > 0) {
            throw new Ai16Exception({
                type: HttpError.CONFLICT,
                description: "Une description de poste avec ces caractéristiques existe déjà pour cette organisation."
            });
        }

        let managerId: number;
        const [personRows] = await connection.query<(RowDataPacket & { idPerson: number })[]>(
            `SELECT idPerson
             FROM person
             WHERE firstname = ?
               AND lastname = ?`,
            toSQLValues(data.managerFirstname, data.managerLastname)
        );

        if (personRows.length > 0) {
            managerId = personRows[0].idPerson;
        } else {
            const [personInsertResult] = await connection.query<ResultSetHeader>(
                `INSERT INTO person (firstname, lastname)
                 VALUES (?, ?)`,
                toSQLValues(data.managerFirstname, data.managerLastname)
            );
            managerId = personInsertResult.insertId;
        }

        const [existingJobTypes] = await connection.query<(RowDataPacket & { label: string })[]>(
            `SELECT label
             FROM JobType
             WHERE label = ?`,
            toSQLValues(data.jobType)
        );

        if (existingJobTypes.length === 0) {
            await connection.query(
                `INSERT INTO JobType (label)
                 VALUES (?)`,
                toSQLValues(data.jobType)
            );
        }

        const [jobDescriptionResult] = await connection.query<ResultSetHeader>(
            `INSERT INTO jobdescription (siren, jobName, jobType, employmentStatus, idManager,
                                         workSchedule, jobDescription, missions,
                                         salaryRange, salaryPerPeriod, salaryUnit)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            toSQLValues(
                siren,
                data.jobName,
                data.jobType,
                data.employmentStatus,
                managerId,
                data.workSchedule,
                data.description,
                data.missions,
                parseInt(data.salaryRange),
                data.salaryPerPeriod,
                data.salaryUnit
            )
        );

        const jobDescriptionId = jobDescriptionResult.insertId;

        for (const docName of data.documents) {
            await connection.query(
                `INSERT INTO RequiredDocument (jobId, documentName)
                 VALUES (?, ?)`,
                toSQLValues(jobDescriptionId, docName)
            );
        }

    } catch (error) {
        throw error;
    }
};

export const getUsersAppliedToOffer = async (cardId: number): Promise<(User & { dateApplication: string })[]> => {
    const connection: Pool = await connectDatabase();

    try {
        const [rows] = await connection.query<(RowDataPacket & User & { dateApplication: string })[]>(`
            SELECT DISTINCT U.*, P.lastName, P.firstName, DATE_FORMAT(dateApplication, "%d/%m/%Y") AS dateApplication
            FROM Attachment A
            INNER JOIN User U ON U.idPerson = A.idPerson
            INNER JOIN Person P ON P.idPerson = U.idPerson
            WHERE A.offerNum = ?
        `, [cardId]);

        return rows.length > 0 ? rows : [];
    } catch (e) {
        throw e;
    }
}