import { ResultSetHeader, RowDataPacket } from "mysql2";
import { Pool } from "mysql2/promise";
import { connectDatabase, toSQLValues } from "../configs/database";
import { OrganizationRequest, OrganizationRequestStatus } from "../entities/organization";

export const insertOrganizationRequest = async (organization: OrganizationRequest) => {
    const connection = await connectDatabase();

    try {
        const [rows] = await connection.execute<RowDataPacket[]>(
            'SELECT label FROM OrganizationType WHERE label = ?',
            toSQLValues(organization.typeOrganization.toUpperCase())
        );

        if(rows.length === 0) {
            await connection.execute<ResultSetHeader>(
                `INSERT INTO OrganizationType VALUES (?);`,
                toSQLValues(organization.typeOrganization.toUpperCase())
            );
        }

        await connection.execute<ResultSetHeader>(
            'INSERT INTO OrganizationRequest (idRecruiter, siren, name, headquarters, typeOrganization, status) VALUES (?, ?, ?, ?, ?, ?)',
            toSQLValues(
                organization.idRecruiter,
                organization.siren,
                organization.name,
                organization.headquarters,
                organization.typeOrganization.toUpperCase(),
                OrganizationRequestStatus.PENDING,
            )
        );
    } catch (error) {
        throw error;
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
        throw error;
    }

    return rows;
}

export const getAllOrganizationRequestsByStatus = async (status: OrganizationRequestStatus): Promise<(OrganizationRequest & {fullName: string})[]>  => {
    const connection: Pool = await connectDatabase();
    let rows: (RowDataPacket & OrganizationRequest & {fullName: string} )[] = [];

    try {
        [rows] = await connection.execute<(RowDataPacket & OrganizationRequest & {fullName: string})[]>(
            `SELECT O.*, CONCAT(P.firstName, ' ', P.lastName) AS fullName
             FROM OrganizationRequest O INNER JOIN User U ON O.idRecruiter = U.idPerson
                                        INNER JOIN Person P ON U.idPerson = P.idPerson
            WHERE O.status = ?`,
            toSQLValues(status)
        )
    } catch (error){
        throw error;
    }

    return rows;
}

export const getOrganizationRequestsSiren = async (): Promise<string[]> => {
    const connection = await connectDatabase();
    let rows: (RowDataPacket & { siren: string })[] = [];

    try {
        [rows] = await connection.execute<(RowDataPacket & { siren: string })[]>('SELECT siren FROM OrganizationRequest');
    } catch (error) {
        throw error;
    }

    return rows.map(organizationRequest => organizationRequest.siren);
}

export const getOrganizationRequestBySiren = async (siren: string): Promise<OrganizationRequest[] | undefined> => {
    const connection = await connectDatabase();
    let rows: (RowDataPacket & OrganizationRequest)[] = [];

    try {
        [rows] = await connection.execute<(RowDataPacket & OrganizationRequest)[]>(
            'SELECT * FROM OrganizationRequest WHERE siren = ?',
            toSQLValues(siren)
        );
    } catch (error) {
        throw error;
    }

    return rows.length > 0 ? rows : undefined;
}

export const getOrganizationRequestById = async (idRequest: number): Promise<OrganizationRequest | undefined> => {
    const connection = await connectDatabase();
    let rows: (RowDataPacket & OrganizationRequest)[] = [];

    try {
        [rows] = await connection.query<(RowDataPacket & OrganizationRequest)[]>(
            `SELECT idRequest,
                idRecruiter,
                siren,
                name,
                headquarters,
                typeOrganization,
                status
            FROM OrganizationRequest WHERE idRequest = ?`,
            toSQLValues(idRequest)
        );
    } catch (error) {
        throw error;
    }

    return rows.length === 0 ? undefined : rows[0];
}

export const updateOrganizationRequestStatusById = async (idRequest: number, status: OrganizationRequestStatus): Promise<void> => {
    const connection = await connectDatabase();

    try {
        await connection.execute<(RowDataPacket)[]>(`
            UPDATE OrganizationRequest
            SET status = ?
            WHERE idRequest = ?
            `,
            toSQLValues(status, idRequest)
        );
    } catch (error) {
        throw error;
    }
}