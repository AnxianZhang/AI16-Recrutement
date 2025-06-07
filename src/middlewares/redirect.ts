import {NextFunction, Response} from "express";
import jwt from "jsonwebtoken";
import {ACCESS_TOKEN_SECRET} from "../configs/env-constants";
import {AuthenticateTokenRequest} from "./types/authentificate-token-request";
import {User, UserType} from "../models/entities/user";
import {HttpError} from "../helpers/types/http-response/http-status";
import {ErrorMessage} from "../helpers/types/http-response/error-message";
import {sendJsonResponse} from "../helpers/send-json-response";

const ROUTE_CONFIG = {
    PUBLIC_PAGES: [
        '/',
        '/registration'
    ],

    LOGIN_PAGES: [
        '/'
    ],

    PAGE_ACCESS: {
        '/admin': [UserType.administrator],
        '/recruiter': [UserType.recruiter],
        '/candidate': [UserType.candidate],
        '/myJobApplications': [UserType.candidate],
    } as Record<string, UserType[]>,

    DEFAULT_PAGES: {
        [UserType.administrator]: '/admin',
        [UserType.recruiter]: '/recruiter',
        [UserType.candidate]: '/candidate'
    } as Record<UserType, string>,

    PROTECTED_API_PATTERNS: [
        '/api/user',
        '/api/card',
        '/api/organization',
        '/api/jobApplication',
        '/api/joinOrganizationRequest',
        '/api/organizationRequest'
    ],

    PUBLIC_API_PATTERNS: [
        '/api/auth'
    ],

    API_ACCESS: {
        '/api/user': [UserType.administrator],
        '/api/card': [...Object.values(UserType)],
        '/api/organizationRequest': [UserType.candidate],
        '/api/organizationRequest/': [UserType.administrator],
        '/api/joinOrganizationRequest': [UserType.candidate],
        '/api/joinOrganizationRequest/': [UserType.administrator],
        '/api/jobApplication': [UserType.candidate],
    } as Record<string, UserType[]>
};

const matchesPattern = (path: string, patterns: string[]): boolean => {
    return patterns.some(pattern => path.startsWith(pattern));
};

const matchesExactPathOrPattern = (path: string, configObject: Record<string, UserType[]>): UserType[] | null => {
    // Vérification exacte d'abord
    if (configObject[path]) {
        return configObject[path];
    }

    // Vérification par pattern (pour les routes dynamiques comme /api/user/:id)
    for (const pattern in configObject) {
        if (path.startsWith(pattern)) {
            return configObject[pattern];
        }
    }

    return null;
};

export const authenticateToken = (req: AuthenticateTokenRequest, res: Response): void => {
    const authHeader = req.headers['authorization'];
    // get token from : "Bearer <token>"
    const token = authHeader && authHeader.split(' ')[1] || req.cookies.accessToken;

    try {
        req.user = jwt.verify(token, ACCESS_TOKEN_SECRET) as User;
    } catch (e) {
        req.user = undefined;
    }
    return;
}

export const globalAuthMiddleware = (req: AuthenticateTokenRequest, res: Response, next: NextFunction): void => {
    const path = req.path;
    const isAPI = path.startsWith('/api/');

    authenticateToken(req, res);

    if (isAPI) {
        // APIs publiques - pas d'authentification requise
        if (matchesPattern(path, ROUTE_CONFIG.PUBLIC_API_PATTERNS)) {
            next();
            return;
        }

        // APIs protégées - authentification requise
        if (matchesPattern(path, ROUTE_CONFIG.PROTECTED_API_PATTERNS)) {
            if (!req.user) {
                sendJsonResponse(res, {
                    type: HttpError.UNAUTHORISED,
                    description: ErrorMessage.NOT_PROVIDED_TOKEN
                });
                return;
            }

            // Vérification des rôles spécifiques pour certaines APIs
            const allowedRoles = matchesExactPathOrPattern(path, ROUTE_CONFIG.API_ACCESS);
            if (allowedRoles) {
                if (!allowedRoles.includes(req.user.userType)) {
                    sendJsonResponse(res, {
                        type: HttpError.FORBIDDEN,
                        description: ErrorMessage.INCORRECT_ROLE,
                    });
                    return;
                }
            }

            next();
            return;
        }

        // API non configurée - on laisse passer (sera gérée par le 404)
        next();
        return;
    }

    // === GESTION DES PAGES ===

    // Page publique
    if (ROUTE_CONFIG.PUBLIC_PAGES.includes(path)) {
        // Si c'est une page de login et que l'utilisateur est connecté, rediriger
        if (ROUTE_CONFIG.LOGIN_PAGES.includes(path) && req.user) {
            const defaultPage = ROUTE_CONFIG.DEFAULT_PAGES[req.user.userType];
            if (defaultPage) {
                res.redirect(defaultPage);
                return;
            }
        }

        next();
        return;
    }

    // Page avec restrictions d'accès
    const allowedRoles = ROUTE_CONFIG.PAGE_ACCESS[path];
    if (allowedRoles) {
        // Utilisateur non connecté
        if (!req.user) {
            res.redirect('/');
            return;
        }

        // Utilisateur connecté mais sans les droits
        if (!allowedRoles.includes(req.user.userType)) {
            const defaultPage = ROUTE_CONFIG.DEFAULT_PAGES[req.user.userType];
            if (defaultPage && path !== defaultPage) {
                res.redirect(defaultPage);
                return;
            }
        }

        // Utilisateur avec les bons droits
        next();
        return;
    }

    // Route non configurée - on laisse passer (sera gérée par le 404)
    next();
};
