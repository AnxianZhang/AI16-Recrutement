import { ResultSetHeader } from "mysql2";
import { connectDatabase, disconnectDatabase, toSQLValues } from "../configs/database";
import { OrganizationRequest } from "../entities/organization-request";

export const insertOrganizationRequest = async (organization: OrganizationRequest) => {
    const connection = await connectDatabase();

    try {
        await connection.execute<ResultSetHeader>(
            'INSERT INTO OrganisationRequest (firstName, lastName) VALUES (?, ?)',
            toSQLValues(user.firstName, user.lastName)
        );
    } catch (error) {
        console.error(error);
    }
    await disconnectDatabase();
}

export const getOrganizationRequestsSiren = async (organization: OrganizationRequest) => {
    const connection = await connectDatabase();

    try {
        const [rows] = await connection.execute<ResultSetHeader>(
            'SELECT siren FROM OrganisationRequest;'
        );
        await disconnectDatabase();
        return rows.map(user => user.email);
    } catch (error) {
        console.error(error);
    }
    await disconnectDatabase();
}