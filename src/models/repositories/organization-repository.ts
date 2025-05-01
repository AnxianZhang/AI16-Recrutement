import { RowDataPacket } from "mysql2";
import { Pool } from "mysql2/promise";
import { connectDatabase, disconnectDatabase, toSQLValues } from "../configs/database";
import { Organization } from "../entities/organization-2";

export const getOrganizationBySiren = async (siren: string): Promise<Organization | undefined> => {
    const connection: Pool = await connectDatabase();
    let rows: (RowDataPacket & Organization)[] = [];

    try {
        [rows] = await connection.execute<(RowDataPacket & Organization)[]>(`
            SELECT siren, name, headquarters, typeOrganization as "typeOrganization"
            FROM Organization
            WHERE siren = ?
        `, toSQLValues(siren));

    } catch (error) {
        throw error;
    } finally {
        await disconnectDatabase();
    }

    return rows.length > 0 ? rows[0] : undefined;
}

export const getOrganizations = async (): Promise<Organization[] | undefined> => {
    const connection: Pool = await connectDatabase();
    let rows: (RowDataPacket & Organization)[] = [];

    try {
        [rows] = await connection.execute<(RowDataPacket & Organization)[]>(`
            SELECT siren, name, headquarters, typeOrganization as "typeOrganization"
            FROM Organization
        `);

    } catch (error) {
        throw error;
    } finally {
        await disconnectDatabase();
    }

    return rows.length > 0 ? rows : undefined;
}

export const updateOrganizationBySiren = async (
    siren: string,
    name: string,
    headquarters: string,
    typeOrganization: string
): Promise<Organization | undefined> => {
    try {
        const connection: Pool = await connectDatabase();
        await connection.execute(
            `
            UPDATE organization
            SET name = ?, headquarters = ?, typeOrganization = ?
            WHERE siren = ?
            `,
            toSQLValues(name, headquarters, typeOrganization, siren)
        );

        const [rows] = await connection.execute<(RowDataPacket & Organization)[]>(
            `SELECT * FROM organization WHERE siren = ?`,
            [siren]
        );

        return rows.length > 0 ? rows[0] : undefined;
    } catch (error) {
        console.error('Erreur lors de la mise à jour de l\'organisation :', error);
        return undefined;
    }
};

export const deleteOrganizationBySiren = async (siren: string): Promise<void> => {
    try {
        const connection: Pool = await connectDatabase();
        await connection.execute(
            `
            DELETE FROM Organization
            WHERE siren = ?
            `,
            toSQLValues(siren)
        );
        return;
    } catch (error) {
        console.error('Erreur lors de la mise à jour de l\'organisation :', error);
        return undefined;
    }
};
