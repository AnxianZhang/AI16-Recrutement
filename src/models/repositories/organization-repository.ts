import {RowDataPacket} from "mysql2";
import {Pool} from "mysql2/promise";
import {connectDatabase, toSQLValues} from "../configs/database";
import {Organization} from "../entities/organization";

export const getRecruiterSiren = async (email: string) => {
    const connection: Pool = await connectDatabase();
    const [orgRows] = await connection.query<(RowDataPacket & { siren: string })[]>(
        `SELECT siren
         FROM user
         WHERE email = ?`,
        toSQLValues(email)
    );

    return orgRows[0]?.siren;
}

export const getOrganizationBySiren = async (siren: string): Promise<Organization | undefined> => {
    const connection: Pool = await connectDatabase();
    let rows: (RowDataPacket & Organization)[] = [];

    try {
        [rows] = await connection.execute<(RowDataPacket & Organization)[]>(`
            SELECT siren, name, headquarters, typeOrganization as typeOrganization
            FROM Organization
            WHERE siren = ?
        `, toSQLValues(siren));

    } catch (error) {
        throw error;
    }

    return rows.length > 0 ? rows[0] : undefined;
}

export const getJobIds = async (email: string) => {
    const connection: Pool = await connectDatabase();
    let rows: (RowDataPacket & { id: string, jobName: string })[] = [];

    const siren: string = await getRecruiterSiren(email);

    try {
        [rows] = await connection.execute<(RowDataPacket & { id: string, jobName: string })[]>(`
            SELECT id, jobName
            FROM jobdescription
            WHERE siren = ?
        `, toSQLValues(siren));

    } catch (error) {
        throw error;
    }

    return rows;
}

export const getOrganizations = async (): Promise<Organization[] | undefined> => {
    const connection: Pool = await connectDatabase();
    let rows: (RowDataPacket & Organization)[] = [];

    try {
        [rows] = await connection.execute<(RowDataPacket & Organization)[]>(`
            SELECT siren, name, headquarters, typeOrganization as typeOrganization
            FROM Organization
        `);

    } catch (error) {
        throw error;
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
                SET name             = ?,
                    headquarters     = ?,
                    typeOrganization = ?
                WHERE siren = ?
            `,
            toSQLValues(name, headquarters, typeOrganization, siren)
        );

        const [rows] = await connection.execute<(RowDataPacket & Organization)[]>(
            `SELECT *
             FROM organization
             WHERE siren = ?`,
            [siren]
        );

        return rows.length > 0 ? rows[0] : undefined;
    } catch (error) {
        return undefined;
    }
};

export const deleteOrganizationBySiren = async (siren: string): Promise<void> => {
    try {
        const connection: Pool = await connectDatabase();
        await connection.execute(
            `
                DELETE
                FROM Organization
                WHERE siren = ?
            `,
            toSQLValues(siren)
        );
        return;
    } catch (error) {
        return undefined;
    }
};

export const createOrganization = async (name: string, siren: string, headquarters: string, typeOrganization: string) => {
    try {
        const connection: Pool = await connectDatabase();
        await connection.execute(
            `
                INSERT INTO Organization(name, siren, headquarters, typeOrganization)
                VALUES (?, ?, ?, ?);
            `,
            toSQLValues(name, siren, headquarters, typeOrganization)
        );
        return;
    } catch (error) {
        console.error(error);
    }
}