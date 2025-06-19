import { ResultSetHeader, RowDataPacket } from 'mysql2';
import { connectDatabase, toSQLValues } from "../configs/database";
import { User, UserStatus, UserType } from "../entities/user";
import { Pool } from "mysql2/promise";
import { EN_VERSION_SORT_FILTERS, FilterGroupMapper, FilterGroupsTitle } from "../../helpers/types/filters";

export const insert = async (user: User): Promise<void> => {
    const connection = await connectDatabase();

    try {
        const [personResult] = await connection.execute<ResultSetHeader>(
            'INSERT INTO Person (firstName, lastName) VALUES (?, ?)',
            toSQLValues(user.firstName, user.lastName)
        );
        const personId = personResult.insertId;

        await connection.execute<ResultSetHeader>(
            'INSERT INTO User (idPerson, email, password, createdAt, status, userType, siren) VALUES (?, ?, ?, ?, ?, ?, ?)',
            toSQLValues(personId, user.email, user.password, user.createdAt, user.status, user.userType, user.siren)
        );
    } catch (error) {
        console.error(error);
    }
}

export const getUserEmails = async (): Promise<string[]> => {
    const connection = await connectDatabase();
    let rows;

    try {
        [rows] = await connection.execute<(RowDataPacket & { email: string })[]>('SELECT email FROM User');

    } catch (error) {
        throw error;
    }

    return rows.map(user => user.email);
};

export const getUserByEmail = async (email: string): Promise<User | undefined> => {
    const connection: Pool = await connectDatabase();
    let users;

    try {
        [users] = await connection.execute<(RowDataPacket & User)[]>(
            'SELECT * FROM User WHERE email = ? LIMIT 1',
            toSQLValues(email)
        );
    } catch (error) {
        throw error;
    }

    return users.length > 0 ? users[0] : undefined;
}

export const getUserById = async (idUser: number): Promise<User | undefined> => {
    const connection: Pool = await connectDatabase();
    let users;

    try {
        [users] = await connection.execute<(RowDataPacket & User)[]>(
            `SELECT * FROM User AS U
            LEFT JOIN Person AS P ON P.idPerson = U.idPerson
            WHERE U.idPerson = ? LIMIT 1`,
            toSQLValues(idUser)
        );
    } catch (error) {
        throw error;
    }

    return users.length > 0 ? users[0] : undefined;
}

export const getAllUsersWithFiltersQuery = (filters: FilterGroupMapper): string => {
    let orderByClause: string = '';
    const orderByFiled: string | undefined = filters[FilterGroupsTitle.SORT]?.entities.pop();

    if (orderByFiled) {
        orderByClause = `ORDER BY ${EN_VERSION_SORT_FILTERS[orderByFiled]}`
        delete filters[FilterGroupsTitle.SORT];
    }

    const params: (string | number)[] = [];


    return ``;
}

export const updateUserToRecruiterByIdPerson = async (idPerson: number, siren: string): Promise<void> => {
    const connection: Pool = await connectDatabase();

    try {
        await connection.execute<ResultSetHeader>(
            `UPDATE User SET userType = ?, siren = ? WHERE idPerson = ?`,
            toSQLValues(UserType.recruiter, siren, idPerson)
        );
    } catch (error) {
        throw error;
    }
}

export const updateUserToAdminByIdPerson = async (idPerson: number): Promise<void> => {
    const connection: Pool = await connectDatabase();

    try {
        await connection.execute<ResultSetHeader>(
            `UPDATE User SET userType = ? WHERE idPerson = ?`,
            toSQLValues(UserType.administrator, idPerson),
        )
    } catch (error) {
        throw error;
    }
}

export const updateUserByIdPerson = async (idPerson: number, firstName: string, lastName: string, email: string, phoneNumber: string): Promise<void> => {
    const connection: Pool = await connectDatabase();

    try {
        await connection.execute<ResultSetHeader>(
            `UPDATE Person SET
            firstName = ?, lastName = ?
            WHERE idPerson = ?`,
            toSQLValues(firstName, lastName, idPerson)
        );

        await connection.execute<ResultSetHeader>(
            `UPDATE User SET
            email = ?, phoneNumber = ?
            WHERE idPerson = ?`,
            toSQLValues(email, phoneNumber, idPerson),
        )
    } catch (error) {
        throw error;
    }
}

export const deleteAdminByIdPerson = async (idPerson: number) => {
    const connection: Pool = await connectDatabase();

    try {
        await connection.execute<ResultSetHeader>(
            `DELETE FROM Admin WHERE idAdmin = ?`,
            toSQLValues(idPerson),
        );
    } catch (error) {
        throw error;
    }
}

export const deleteUserByIdPerson = async (idPerson: number) => {
    const connection: Pool = await connectDatabase();

    try {
        await connection.execute<ResultSetHeader>(
            `DELETE FROM User WHERE idPerson = ?`,
            toSQLValues(idPerson),
        );
    } catch (error) {
        throw error;
    }
}

export const toggleUser = async (idPerson: number, status: UserStatus) => {
    const connection: Pool = await connectDatabase();

    try {
        await connection.execute(`
            UPDATE User
            SET status = ?
            WHERE idPerson = ?
        `, toSQLValues(status, idPerson));
    } catch (e) {
        throw e;
    }
}