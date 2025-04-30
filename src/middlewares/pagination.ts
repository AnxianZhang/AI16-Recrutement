import {Response, Request, NextFunction} from 'express';
import {Pool} from "mysql2/promise";
import {connectDatabase, disconnectDatabase} from "../models/configs/database";
import {RowDataPacket} from "mysql2";
import {sendJsonResponse} from "../helpers/send-json-response";
import {FilterGroupMapper} from "../helpers/types/filters";
import {Ai16Exception} from "../helpers/types/http-response/ai16-Exception";

export type SqlQueryBuilder = (filters: FilterGroupMapper) => { query: string; params: (string | number)[] };

/**
 * Generic function used to retrieve in res.locals.pagination all infos
 * about the paginated data. 
 * The default value for the:
 *  - current page            : 1
 *  - limit of item in a page : 6
 * 
 * @param sqlQueryBuilder builder that construct the sql request
 * @param defaultNumPage
 * @param defaultLimit
 * 
 * @returns the middleware
 */
export const paginateData = <T>(sqlQueryBuilder: SqlQueryBuilder, defaultNumPage: number = 1, defaultLimit: number = 6) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        const page: number = Number(req.body.page) || defaultNumPage;
        const limit: number = Number(req.body.limit) || defaultLimit;

        delete req.body.page;
        delete req.body.limit;

        const connection: Pool = await connectDatabase();
        let offSet: number = (page - 1) * limit
        let rows: T[] = [];

        try {
            const {query, params}: { query: string; params: (string | number)[] } = sqlQueryBuilder(req.body);
            [rows] = await connection.query<(RowDataPacket & T)[]>(
                `${query} LIMIT ? OFFSET ?`, [...(params || []), limit, offSet]
            );

            const [countRows] = await connection.query<RowDataPacket[]>(
                `SELECT COUNT(*) AS total
                 FROM (${query}) AS filteredOffer`, params
            );

            res.locals.paginatedData = {
                pagination: {
                    page: page,
                    limit: limit,
                    maxPage: Math.ceil(countRows[0].total / limit) || 1,
                },
                content: rows,
            };
            next();
        } catch (e) {
            sendJsonResponse(res, {...Ai16Exception.getError(e)});
        } finally {
            await disconnectDatabase();
        }
    }
}