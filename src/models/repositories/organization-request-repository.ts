import { ResultSetHeader, RowDataPacket } from "mysql2";
import { connectDatabase, disconnectDatabase, toSQLValues } from "../configs/database";
import { OrganizationRequest } from "../entities/organization-request";

export const insertOrganizationRequest = async (organization: OrganizationRequest) => {
    const connection = await connectDatabase();

    try {
        await connection.execute<ResultSetHeader>(
            'INSERT INTO OrganisationRequest (idRecruiter, siren, name, headquarters, typeOrganization) VALUES (?, ?, ?, ?, ?)',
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
    }
    await disconnectDatabase();
}

export const getOrganizationRequestsSiren = async (): Promise<string[]> => {
    const connection = await connectDatabase();

    try {
        const [rows] = await connection.execute<(RowDataPacket & { siren: string })[]>('SELECT siren FROM OrganisationRequest');
        await disconnectDatabase();
        return rows.map(organizationRequest => organizationRequest.siren);
    } catch (error) {
        console.error(error);
        await disconnectDatabase();
        throw error;
    }
}

export const getOrganizationRequestById = async (idRequest: number): Promise<OrganizationRequest | undefined> => {
    const connection = await connectDatabase();

    try {
        const [rows] = await connection.execute<(RowDataPacket & OrganizationRequest)[]>(
            'SELECT * FROM OrganisationRequest WHERE idRequest = ?',
            toSQLValues(idRequest)
        );
        await disconnectDatabase();
        return rows.length == 0 ? undefined : rows[0];
    } catch (error) {
        console.error(error);
        await disconnectDatabase();
        throw error;
    }
}