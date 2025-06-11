import { NextFunction, Response } from 'express';
import { Pool } from "mysql2/promise";
import { connectDatabase } from "../models/configs/database";
import { RowDataPacket } from "mysql2";
import { sendJsonResponse } from "../helpers/send-json-response";
import { Ai16Exception } from "../helpers/types/http-response/ai16-Exception";
import { FilterBuilderConstructor } from "../models/repositories/type/filter-builder";
import { AuthenticateTokenRequest } from "./types/authentificate-token-request";
import { HttpError } from "../helpers/types/http-response/http-status";
import { ErrorMessage } from "../helpers/types/http-response/error-message";

const DEFAULT_NUMBER_PAGES = 1;
const DEFAULT_LIMIT = 6;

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
export const paginateData = <Card>(FilterBuilder: FilterBuilderConstructor, defaultNumPage: number = DEFAULT_NUMBER_PAGES, defaultLimit: number = DEFAULT_LIMIT) => {
    return async (req: AuthenticateTokenRequest, res: Response, next: NextFunction) => {
        let filtersRequest: any = {};
        let searchPattern: string | undefined;
        let page: number = defaultNumPage;
        let limit: number = defaultLimit;

        if (req.query.filters) {
            filtersRequest = JSON.parse(req.query.filters as string).filters;

            const parsedPage = Number(filtersRequest.page);
            page = Number.isInteger(parsedPage) && parsedPage > 0 ? parsedPage : defaultNumPage;

            const parsedLimit = Number(filtersRequest.limit);
            limit = Number.isInteger(parsedLimit) && parsedLimit > 0 ? parsedLimit : defaultLimit;

            searchPattern = filtersRequest.searchPattern;
        }


        delete filtersRequest.page;
        delete filtersRequest.limit;
        delete filtersRequest.searchPattern;

        const connection: Pool = await connectDatabase();
        let offSet: number = (page - 1) * limit
        let rows: Card[] = [];

        try {
            const {query, params}: {
                query: string;
                params: (string | number)[]
            } = new FilterBuilder(filtersRequest, req.user, searchPattern).buildSqlStatement();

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