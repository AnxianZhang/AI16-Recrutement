import { Request, Response } from "express";
import {
    buildManageJoinOrganizationRequest,
    buildManageUserCard,
    buildMyJobApplicationCard,
    buildOfferCard,
    buildOrganizationOfferCard
} from "../helpers/card-builder";
import { connexionInputs, registrationInputs } from "../helpers/types/authentication-inputs";
import {ManageJoinRequestCard, ManageUserCard, OfferCard} from "../helpers/types/card";
import {
    CANDIDATE_FILTERS,
    MANAGE_JOIN_ORGANIZATION_REQUEST,
    MANAGE_OFFER_FILTERS,
    MANAGE_USER_FILTERS
} from "../helpers/types/filters";
import { PaginateResponse } from "../middlewares/types/PaginateResponse";
import {Organization, OrganizationRequest} from "../models/entities/organization";
import { UserType } from "../models/entities/user";
import * as OrganisationRequestsService from "../models/services/organization-request-service";
import * as OrganizationService from '../models/services/organization-service';
import {getAllOffersConstants} from "../models/services/offer-services";
import {getJobIds} from "../models/services/organization-service";
import {AuthenticateTokenRequest} from "../middlewares/types/authentificate-token-request";

export const authentication = (req: Request, res: Response): void => {
    res.render('authentication', {
        isLogin: true,
        pageTitle: 'Authentification',
        changePage: {
            message: "Pas encore de compte ? ",
            clickable: "S'inscrire",
            link: "/registration"
        },
        textButton: "Se connecter",
        isConnection: true,
        inputs: connexionInputs,
        scriptOnSubmit: "/js/auth.js",
    });
}

export const registration = (req: Request, res: Response): void => {
    res.render('authentication', {
        isLogin: true,
        pageTitle: 'Inscription',
        changePage: {
            message: "Déjà un compte ? ",
            clickable: "Se connecter",
            link: "/"
        },
        textButton: "S'inscrire",
        inputs: registrationInputs,
        scriptOnSubmit: "/js/register.js",
    });
}

export const admin = async (req: Request, res: Response): Promise<void> => {
    const { content, pagination }: PaginateResponse<ManageUserCard> = res.locals.paginatedData;
    const notifications: OrganizationRequest[] = await OrganisationRequestsService.getAllOrganizationRequests();

    res.render('admins', {
        role: UserType.administrator,
        pageTitle: 'Gérer les utilisateurs',
        navTitles: [
            { name: 'Gérer les utilisateurs', url: '#' },
            { name: 'Gérer les organisation', url: '/manageJoinOrganizationRequest' }
        ],
        cards: buildManageUserCard(content),
        pagination: pagination,
        notificationsContents: notifications,
        filters: MANAGE_USER_FILTERS,
    })
}

export const manageJoinOrganizationRequest = async (req: Request, res: Response): Promise<void> => {
    const { content, pagination }: PaginateResponse<ManageJoinRequestCard> = res.locals.paginatedData;
    const notifications: OrganizationRequest[] = await OrganisationRequestsService.getAllOrganizationRequests();

    res.render('admins', {
        role: UserType.administrator,
        pageTitle: 'Requêtes d\'adhésion',
        navTitles: [
            { name: 'Gérer les utilisateurs', url: '/admin' },
            { name: 'Requêtes d\'adhésion', url: '#' }
        ],
        cards: buildManageJoinOrganizationRequest(content),
        pagination: pagination,
        notificationsContents: notifications,
        filters: MANAGE_JOIN_ORGANIZATION_REQUEST,
    })
}

export const recruiter = async (req: AuthenticateTokenRequest, res: Response) => {
    const {content, pagination}: PaginateResponse<OfferCard> = res.locals.paginatedData;

    res.render('recruiter', {
        role: UserType.recruiter,
        pageTitle: 'Gérer les offres',
        navTitles: [
            { name: 'Gérer les offres', url: '#' },
            { name: 'Voir les candidatures', url: '#' },
            { name: 'Candidater', url: '#' },
        ],
        cards: buildOrganizationOfferCard(content),
        pagination: pagination,
        organizationConstants: getAllOffersConstants(),
        jobIds: await getJobIds(req.user?.email ?? ''),
        filters: MANAGE_OFFER_FILTERS,
    });
}

export const candidate = async (req: Request, res: Response): Promise<void> => {
    const { content, pagination }: PaginateResponse<OfferCard> = res.locals.paginatedData;
    const organizations = await OrganizationService.getAllOrganizations();

    res.render('users', {
        role: UserType.candidate,
        pageTitle: "Postuler à une offre",
        navTitles: [
            { name: 'Postuler à une offre', url: '#' },
            { name: 'Mes candidatures', url: '/myJobApplications' },
            { name: 'Devenir recruteur', url: '#' },
        ],
        cards: buildOfferCard(content),
        pagination: pagination,
        filters: CANDIDATE_FILTERS,
        organizationDetails: organizations.map((organization: Organization) => ({
                name: organization.name,
                siren: organization.siren
            })
        )
    })
}

export const myJobApplications = async (req: Request, res: Response): Promise<void> => {
    const { content, pagination }: PaginateResponse<OfferCard> = res.locals.paginatedData;
    const organizations = await OrganizationService.getAllOrganizations();

    res.render('users', {
        role: UserType.candidate,
        pageTitle: "Mes candidatures",
        navTitles: [
            { name: 'Postuler à une offre', url: '/candidate' },
            { name: 'Mes candidatures', url: '/myJobApplications' },
            { name: 'Devenir recruteur', url: '#' },
        ],
        cards: buildMyJobApplicationCard(content),
        pagination: pagination,
        filters: CANDIDATE_FILTERS,
        organizationDetails: organizations.map(organization => ({
            name: organization.name,
            siren: organization.siren
        })),
    })
}

export const viewApplications = async (req: Request, res: Response): Promise<void> => {
    const { content, pagination }: PaginateResponse<OfferCard> = res.locals.paginatedData;
    const organizations = await OrganizationService.getAllOrganizations();

    /**
     * TODO: get Usertype with token here
     *       make offer with pagination
     * */
    res.render('recruiter', {
        role: UserType.candidate,
        pageTitle: "Mes candidatures",
        navTitles: [
            { name: 'Postuler à une offre', url: '/candidate' },
            { name: 'Mes candidatures', url: '/myJobApplications' },
            { name: 'Devenir recruteur', url: '#' },
        ],
        cards: buildMyJobApplicationCard(content),
        pagination: pagination,
        filters: CANDIDATE_FILTERS,
        organizationDetails: organizations.map(organization => ({
            name: organization.name,
            siren: organization.siren
        })),
    })
}