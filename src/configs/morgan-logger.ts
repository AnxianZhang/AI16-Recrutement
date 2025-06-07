import morgan, {Options, TokenIndexer} from "morgan";
import {Express, Request, Response} from "express";
import chalk from "chalk";

export const configureMorgan = (app: Express): void => {
    const options: Options<Request, Response> = {
        skip: (req: Request, res: Response): boolean =>
            req.url.match(/\.(css|js|jpg|png|svg|ico|woff2?)$/) !== null,
    };

    morgan.token('x-malicious-header', (req: Request) => req.headers['x-malicious-header'] as string || '-');

    const getLog = (tokens: TokenIndexer<Request, Response>, req: Request, res: Response): string => {
        const date = tokens.date(req, res, 'iso');
        const method = tokens.method(req, res);
        const url = tokens.url(req, res);
        const status = tokens.status(req, res);
        const responseTime = tokens['response-time'](req, res);
        const maliciousHeader = tokens['x-malicious-header'](req, res);

        const maliciousPart = maliciousHeader && maliciousHeader !== '-'
            ? ` | x-malicious-header: ${maliciousHeader}`
            : '';

        return `[${date}] | ${method} | ${url} | ${status} ${responseTime} ms${maliciousPart}`;
    };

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