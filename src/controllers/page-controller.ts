import { Request, Response } from "express";
import { UserType } from "../models/entities/user";
import { JobOfferCardsData, OrganizationRequest } from "../models/entities/organization";
import * as OrganisationRequestsService from "../models/services/organization-request-service"
import * as OrganisationServices from "../models/services/organization-services"
import { CANDIDATE_FILTERS } from "../helpers/types/filters";

export const authentication = (req: Request, res: Response): void => {
    res.render('authentication', {
        isLogin: true,
        title: 'this is the CONNECTIOOOOOOON page',
    });
}

export const registration = (req: Request, res: Response): void => {
    res.render('registration', {
        isLogin: true,
        title: 'register yourself in the app OwO',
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
    const organizationOffers: JobOfferCardsData[] = await OrganisationServices.getAllOrganizationOffers()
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