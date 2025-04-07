import { ResultSetHeader, RowDataPacket } from "mysql2";
import { connectDatabase, disconnectDatabase, toSQLValues } from "../configs/database";
import {JobOfferCardsData, OrganizationRequest} from "../entities/organization";
import {Pool} from "mysql2/promise";

export const insertOrganizationRequest = async (organization: OrganizationRequest) => {
    const connection = await connectDatabase();

    try {
        await connection.execute<ResultSetHeader>(
            'INSERT INTO OrganizationRequest (idRecruiter, siren, name, headquarters, typeOrganization) VALUES (?, ?, ?, ?, ?)',
            toSQLValues(
                organization.idRecruiter,
                organization.siren,
                organization.name,
                organization.headquarters,
                organization.typeOrganization
            )
        );
    } catch (error) {
        console.error(error);
        throw error;
    } finally {
        await disconnectDatabase();
    }
}

export const getAllOrganizationRequests = async (): Promise<(OrganizationRequest & {fullName: string})[]>  => {
    const connection: Pool = await connectDatabase();
    let rows: (RowDataPacket & OrganizationRequest & {fullName: string} )[] = [];

    try {
        [rows] = await connection.execute<(RowDataPacket & OrganizationRequest & {fullName: string})[]>(
            `SELECT O.*, CONCAT(P.firstName, ' ', P.lastName) AS fullName
             FROM OrganizationRequest O INNER JOIN User U ON O.idRecruiter = U.idPerson
                                        INNER JOIN Person P ON U.idPerson = P.idPerson`
        )
    } catch (error){
        console.error(error);
        throw error;
    } finally {
        await disconnectDatabase();
    }

    return rows;
}

export const getAllOrganizationOffers = async (): Promise<(JobOfferCardsData)[]>  => {
    const connection: Pool = await connectDatabase();
    let rows: (RowDataPacket & JobOfferCardsData)[] = [];

    try {
        [rows] = await connection.execute<(RowDataPacket & JobOfferCardsData)[]>(`
            SELECT J.jobName                            AS jobTitle
                 , DATEDIFF(CURDATE(), O.publishedDate) AS publishedSince
                 , ORG.name                             AS organizationName
                 , ORG.headquarters                     AS organizationLocation
            FROM Offer O INNER JOIN jobdescription J ON O.jobId = J.id 
                         INNER JOIN organization ORG ON J.siren = ORG.siren
            WHERE O.publishedDate IS NOT NULL;
        `);

    } catch (error){
        console.error(error);
        throw error;
    } finally {
        await disconnectDatabase();
    }

    return rows;
}

export const getOrganizationRequestsSiren = async (): Promise<string[]> => {
    const connection = await connectDatabase();
    let rows: (RowDataPacket & { siren: string })[] = [];

    try {
        [rows] = await connection.execute<(RowDataPacket & { siren: string })[]>('SELECT siren FROM OrganizationRequest');
    } catch (error) {
        console.error(error);
        throw error;
    } finally {
        await disconnectDatabase();
    }

    return rows.map(organizationRequest => organizationRequest.siren);
}

export const getOrganizationRequestById = async (idRequest: number): Promise<OrganizationRequest | undefined> => {
    const connection = await connectDatabase();
    let rows: (RowDataPacket & OrganizationRequest)[] = [];

    try {
        [rows] = await connection.execute<(RowDataPacket & OrganizationRequest)[]>(
            'SELECT * FROM OrganizationRequest WHERE idRequest = ?',
            toSQLValues(idRequest)
        );
    } catch (error) {
        console.error(error);
        throw error;
    } finally {
        await disconnectDatabase();
    }

    return rows.length == 0 ? undefined : rows[0];
}