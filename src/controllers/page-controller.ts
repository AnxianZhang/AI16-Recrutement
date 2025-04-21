import { Request, Response } from "express";
import { connexionInputs, registrationInputs } from "../helpers/types/authentication-inputs";
import { CANDIDATE_FILTERS } from "../helpers/types/filters";
import { OrganizationRequest } from "../models/entities/organization";
import { UserType } from "../models/entities/user";
import * as OrganisationRequestsService from "../models/services/organization-request-service";
import {PaginateResponse} from "../middlewares/types/PaginateResponse";
import {JobOfferCardsData} from "../models/entities/offer";

export const authentication = (req: Request, res: Response): void => {
    res.render('authentication', {
        isLogin: true,
        title: 'Authentification',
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
        title: 'Inscription',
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
    // TODO: get Usertype with token here
    const notifications: OrganizationRequest[] = await OrganisationRequestsService.getAllOrganizationRequests();

    res.render('candidate', {
        role: UserType.administrator,
        titles: [
            'Gérer les utilisateurs',
            'Gérer les organisation',
            'Devenir recruteur'
        ],
        notificationsContents: notifications,
    })
}

export const candidate = async (req: Request, res: Response): Promise<void> => {
    const paginatedData: PaginateResponse<JobOfferCardsData> = res.locals.paginatedData;

    /**
     * TODO: get Usertype with token here
     *       make offer with pagination
     * */
    res.render('candidate', {
        role: UserType.candidate,
        titles: [
            'Postuler à une offre',
            'Mes candidatures',
            'Devenir recruteur'
        ],
        organizationOffers: paginatedData.content,
        pagination: paginatedData.pagination,
        filters: CANDIDATE_FILTERS,
    })
}