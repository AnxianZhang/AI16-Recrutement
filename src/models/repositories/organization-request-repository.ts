import { ResultSetHeader, RowDataPacket } from "mysql2";
import { connectDatabase, disconnectDatabase, toSQLValues } from "../configs/database";
import { OrganizationRequest } from "../entities/organization-request";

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