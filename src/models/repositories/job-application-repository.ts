import { ResultSetHeader, RowDataPacket } from "mysql2";
import { connectDatabase, toSQLValues } from "../configs/database"
import { Attachment } from "../entities/organization";

export const insertJobApplication = async (filePath: string, idPerson: number, numOffer: number): Promise<void> => {
    const client = await connectDatabase();

    try {
        await client.query<ResultSetHeader>(`INSERT INTO Attachment
                                             VALUES (?, ?, ?, ?)`,
            toSQLValues(filePath, numOffer, idPerson, new Date())
        );
    } catch (error) {
        throw error;
    }
}

export const getJobApplicationExists = async (idPerson: number, numOffer: number): Promise<boolean> => {
    const client = await connectDatabase();

    try {
        const [rows] = await client.query<(RowDataPacket & Attachment)[]>(
            `SELECT *
             FROM Attachment
             WHERE idPerson = ?
               AND offerNum = ?;`,
            [idPerson, numOffer]
        );
        return rows.length > 0;
    } catch (error) {
        throw error;
    }
};

export const getJobApplicationByIdPersonAndNumOffer = async (idPerson: number, numOffer: number): Promise<Attachment[]> => {
    const client = await connectDatabase();

    try {
        const [rows] = await client.query<(RowDataPacket & Attachment)[]>(
            `SELECT *
             FROM Attachment
             WHERE idPerson = ?
               AND offerNum = ?;`,
            [idPerson, numOffer]
        );
        return rows.length > 0 ? rows : [];
    } catch (error) {
        throw error;
    }
}

export const deleteJobApplication = async (idPerson: number, numOffer: number): Promise<void> => {
    const client = await connectDatabase();
    try {
        await client.query(
            `DELETE
             FROM Attachment
             WHERE idPerson = ?
               AND offerNum = ?`,
            [idPerson, numOffer]
        );

    } catch (error) {
        throw error
    }
}
