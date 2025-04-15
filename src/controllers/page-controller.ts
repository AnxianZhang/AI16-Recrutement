import { Request, Response } from "express";
import { UserType } from "../models/entities/user";
import { JobOfferCardsData, OrganizationRequest } from "../models/entities/organization";
import * as OrganisationRequestsService from "../models/services/organization-request-service"
import * as OrganisationServices from "../models/services/offer-services"
import { CANDIDATE_FILTERS } from "../helpers/types/filters";

export const authentication = (req: Request, res: Response): void => {
    res.render('authentication', {
        isLogin: true,
        title: 'Authentication',
        changePage: {
            message: "Pas encore de compte ? ",
            clickable: "S'inscrire",
            link: "/registration"
        },
        inputs: [
            {
                name: "email",
                type: "email",
                placeholder: "E-mail",
            },
            {
                name: "password",
                type: "password",
                placeholder: "Mot de passe"
            }
        ]
    });
}

export const registration = (req: Request, res: Response): void => {
    res.render('registration', {
        isLogin: true,
        title: 'Authentication',
        changePage: {
            message: "Déjà un compte ? ",
            clickable: "Se connecter",
            link: "/"
        },
        inputs: [
            {
                name: "Nom",
                type: "text",
                placeholder: "Nom",
            },
            {
                name: "Prénom",
                type: "text",
                placeholder: "Prénom",
            },
            {
                name: "Numéro de téléphone",
                type: "number",
                placeholder: "Téléphone",
            },
            {
                name: "email",
                type: "email",
                placeholder: "E-mail",
            },
            {
                name: "password",
                type: "password",
                placeholder: "Mot de passe"
            }
        ]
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
    const organizationOffers: JobOfferCardsData[] = await OrganisationServices.getAllOffers()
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
        organizationOffers: organizationOffers,
        filters: CANDIDATE_FILTERS,
    })
}