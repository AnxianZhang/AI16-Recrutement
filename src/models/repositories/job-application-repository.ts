import { ResultSetHeader, RowDataPacket } from "mysql2";
import { connectDatabase, toSQLValues } from "../configs/database"

export const insertJobApplication = async (filePath: string, idPerson: number, numOffer: number): Promise<void> => {
    const client = await connectDatabase();

    try {
        await client.query<ResultSetHeader>(`INSERT INTO Attachment VALUES (?, ?, ?)`,
            toSQLValues(filePath, idPerson, numOffer)
        );
    } catch (error) {
        throw error;
    }
}

export const getJobApplicationExists = async (idPerson: number, numOffer: number): Promise<boolean> => {
    const client = await connectDatabase();
    let result;

    try {
        [result] = await client.query<(RowDataPacket)[]>(`SELECT * FROM attachment WHERE idPerson = ? AND offerNum = ?;`,
            toSQLValues(idPerson, numOffer)
        );
        console.log(result);
    } catch (error) {
        throw error;
    }

    return result.length > 0;
}