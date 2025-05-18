import {Response, Request, NextFunction} from 'express';
import {Pool} from "mysql2/promise";
import {connectDatabase} from "../models/configs/database";
import {RowDataPacket} from "mysql2";
import {sendJsonResponse} from "../helpers/send-json-response";
import {Ai16Exception} from "../helpers/types/http-response/ai16-Exception";
import {FilterBuilderConstructor} from "../models/repositories/type/filter-builder";
import {AuthenticateTokenRequest} from "./types/authentificate-token-request";

/**
 * Generic function used to retrieve in res.locals.pagination all infos
 * about the paginated data.
 * The default value for the:
 *  - current page            : 1
 *  - limit of item in a page : 6
 *
 * @param FilterBuilder
 * @param defaultNumPage
 * @param defaultLimit
 *
 * @returns the middleware
 */
export const paginateData = <Card>(FilterBuilder: FilterBuilderConstructor,defaultNumPage: number = 1, defaultLimit: number = 6) => {
    return async (req: AuthenticateTokenRequest, res: Response, next: NextFunction) => {
        const page: number = Number(req.body.page) || defaultNumPage;
        const limit: number = Number(req.body.limit) || defaultLimit;

        delete req.body.page;
        delete req.body.limit;

        const connection: Pool = await connectDatabase();
        let offSet: number = (page - 1) * limit
        let rows: Card[] = [];

        try {
            const {query, params}: { query: string; params: (string | number)[] } = new FilterBuilder(req.body, req.user).buildSqlStatement();
            [rows] = await connection.query<(RowDataPacket & Card)[]>(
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
        }
    }
}