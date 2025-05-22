import morgan, { Options, TokenIndexer } from "morgan";
import { Express, Request, Response } from "express";
import chalk from "chalk";

export const configureMorgan = (app: Express): void => {
    const options: Options<Request, Response> = {
        skip: (req: Request, res: Response): boolean =>
            req.url.match(/\.(css|js|jpg|png|svg|ico|woff2?)$/) !== null,
    };

    const getLog = (tokens: TokenIndexer<Request, Response>, req: Request, res: Response): string =>(
        `[${tokens.date(req, res, 'iso')}] | ${tokens.method(req, res)} | ${tokens.url(req, res)} | ${tokens.status(req, res)} ${tokens['response-time'](req, res)} ms`
    )

    const logger = morgan((tokens: TokenIndexer<Request, Response>, req: Request, res: Response) => {
        const status = Number(tokens.status(req, res));
        if (status >= 400)
            return chalk.red(getLog(tokens, req, res));

        if (status < 400)
            return chalk.cyan(getLog(tokens, req, res));

        return null;
    }, options);

    app.use(logger);
};