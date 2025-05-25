import {ResultSetHeader, RowDataPacket} from "mysql2";
import {Pool} from "mysql2/promise";
import {connectDatabase, toSQLValues} from "../configs/database";
import {RequiredDocument, JobOfferDetails} from "../entities/organization";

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

export const updateJobOfferDetails = async (data: any): Promise<JobOfferDetails | undefined> => {
        const connection: Pool = await connectDatabase();
        const parsedId: number = parseInt(data.cardId);
        try {
            await connection.query<ResultSetHeader>(
                `UPDATE jobdescription J JOIN offer O
                 ON J.id = O.jobId
                     SET
                         J.jobName = ?, J.jobType = ?, J.employmentStatus = ?, J.workSchedule = ?, J.jobDescription = ?, J.missions = ?, J.salaryRange = ?, J.salaryPerPeriod = ?, J.salaryUnit = ?, O.status = ?, O.validDate = STR_TO_DATE(?, '%d-%m-%Y')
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
                    parsedId,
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
                    `DELETE RD
                     FROM RequiredDocument RD INNER JOIN jobdescription J ON RD.jobId = J.id
                         INNER JOIN offer O ON J.id = O.jobId
                     WHERE O.num = ? AND RD.documentName IN (
                    ${toRemove.map(_ => '?').join(',')}
                    )`,
                    toSQLValues(parsedId, ...toRemove)
                );

            for (const docName of toAdd)
                await connection.query(
                    `INSERT INTO RequiredDocument (jobId, documentName)
                     SELECT J.id, ?
                     FROM jobdescription J INNER JOIN offer O ON J.id = O.jobId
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
;
