import { connectDatabase } from "../database/database-config";
import { User } from "../entities/user";

export const insert = async (user: User): Promise<void> => {
    const connection = connectDatabase();

    connection.query('SELECT * from Offer', function (error, results, fields) {
        if (error) throw error;
        console.log('The solution is: ', JSON.stringify(results));
    });
}