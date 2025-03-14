import mysql, { Connection } from 'mysql2';

let connection: Connection | null = null;

export const connectDatabase = () => {
    if(connection == null) {
        connection = mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: 'root',
            database: 'testing',
        });
    }

    connection.connect();
    return connection;
}

export const disconnectDatabase = () => {
    connection?.end();
}