import { ResultSetHeader, RowDataPacket } from "mysql2";
import { Pool } from "mysql2/promise";
import { connectDatabase, toSQLValues } from "../configs/database";
import { OrganizationRequest, OrganizationRequestStatus } from "../entities/organization";

export const insertJoinOrganizationRequest = async (idPerson: number, siren: string, status: OrganizationRequestStatus) => {
    const connection = await connectDatabase();

    try {
        await connection.execute<ResultSetHeader>(
            'INSERT INTO JoinOrganizationRequest(idRecruiter, siren, status) VALUES(?, ?, ?)',
            toSQLValues(idPerson, siren, status)
        );
    } catch (error) {
        throw error;
    }
}

export const getAllJoinOrganizationRequests = async (): Promise<(OrganizationRequest & {fullName: string})[]>  => {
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

export const getJoinOrganizationRequestByUserAndSiren = async (idRecruiter: number, siren: string): Promise<OrganizationRequest[] | undefined> => {
    const connection = await connectDatabase();
    let rows: (RowDataPacket & OrganizationRequest)[] = [];

    try {
        [rows] = await connection.execute<(RowDataPacket & OrganizationRequest)[]>(
            'SELECT * FROM JoinOrganizationRequest WHERE idRecruiter = ? AND siren = ?',
            toSQLValues(idRecruiter, siren)
        );
    } catch (error) {
        throw error;
    }

    return rows.length > 0 ? rows : undefined;
}

export const getJoinOrganizationRequestById = async (idRequest: number): Promise<OrganizationRequest | undefined> => {
    const connection = await connectDatabase();
    let rows: (RowDataPacket & OrganizationRequest)[] = [];

    try {
        [rows] = await connection.query<(RowDataPacket & OrganizationRequest)[]>(
            `SELECT * FROM JoinOrganizationRequest WHERE idRequest = ?`,
            toSQLValues(idRequest)
        );
    } catch (error) {
        throw error;
    }

    return rows.length === 0 ? undefined : rows[0];
}

export const updateJoinOrganizationRequestStatusById = async (idRequest: number, status: OrganizationRequestStatus): Promise<void> => {
    const connection = await connectDatabase();

    try {
        await connection.execute<(RowDataPacket)[]>(`
            UPDATE JoinOrganizationRequest
            SET status = ?
            WHERE idRequest = ?
            `,
            toSQLValues(status, idRequest)
        );
    } catch (error) {
        throw error;
    }
}