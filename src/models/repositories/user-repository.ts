import { ResultSetHeader, RowDataPacket } from 'mysql2';
import { connectDatabase, disconnectDatabase, toSQLValues } from "../configs/database";
import { User } from "../entities/user";

export const insert = async (user: User): Promise<void> => {
    const connection = await connectDatabase();
    
    try {
        const [ personResult ] = await connection.execute<ResultSetHeader>(
            'INSERT INTO Person (firstName, lastName) VALUES (?, ?)',
            toSQLValues(user.firstName, user.lastName)
        );
        const personId = personResult.insertId;
    
        await connection.execute<ResultSetHeader>(
            'INSERT INTO User (idPerson, email, password, createdAt, status, userType, siren) VALUES (?, ?, ?, ?, ?, ?, ?)',
            toSQLValues(personId, user.email, user.password, user.createdAt, user.status, user.userType, user.siren)
        );
    } catch(error) {
        console.error(error);
    }
    await disconnectDatabase();
}


export const getUserEmails = async (): Promise<string[]> => {
    const connection = await connectDatabase();

    try {
        const [rows] = await connection.execute<(RowDataPacket & { email: string })[]>('SELECT email FROM User');
        await disconnectDatabase();
        return rows.map(user => user.email);
    } catch (error) {
        console.error('Erreur SQL:', error);
        await disconnectDatabase();
        throw error;
    }
};
