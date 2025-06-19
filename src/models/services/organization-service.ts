import {Ai16Exception} from "../../helpers/types/http-response/ai16-Exception";
import {HttpError} from "../../helpers/types/http-response/http-status";
import {Organization} from "../entities/organization";
import * as OrganizationRepository from "../repositories/organization-repository";
import * as OfferRepository from "../repositories/offer-repository";
import {checkIsUserRecruiterInOrganizationOrThrow} from "./user-service";
import {getRecruiterSiren} from "../repositories/organization-repository";
import { User } from "../entities/user";

const getOrganizationOrThrow = async (siren: string): Promise<Organization> => {
    const organization = await OrganizationRepository.getOrganizationBySiren(siren);
    if (!organization) {
        throw new Ai16Exception({
            type: HttpError.NOT_FOUND,
            description: 'Organization does not exist'
        });
    }
    return organization;
}

export const getOrganizationBySiren = async (siren: string): Promise<Organization> => {
    return await getOrganizationOrThrow(siren);
}

export const getAllOrganizations = async (): Promise<Organization[]> => {
    const organizations = await OrganizationRepository.getOrganizations();
    if (!organizations) {
        throw new Ai16Exception({
            type: HttpError.NOT_FOUND,
            description: 'Organization does not exist'
        });
    }

    return organizations;
}

export const createOrganization = async (name: string, siren: string, headquarters: string, typeOrganization: string): Promise<void> => {
    const organization = await OrganizationRepository.getOrganizationBySiren(siren);
    if (organization) {
        throw new Ai16Exception({
            type: HttpError.NOT_FOUND,
            description: 'SIREN already exists'
        });
    }

    await OrganizationRepository.createOrganization(name, siren, headquarters, typeOrganization);
}

export const updateOrganizationBySiren = async (
    email: string,
    siren: string,
    name: string,
    headquarters: string,
    typeOrganization: string
): Promise<Organization> => {
    const organization = await getOrganizationOrThrow(siren);
    await checkIsUserRecruiterInOrganizationOrThrow(email, siren);

    organization.name = name;
    organization.headquarters = headquarters;
    organization.typeOrganization = typeOrganization;

    const updatedOrganization = await OrganizationRepository.updateOrganizationBySiren(siren, name, headquarters, typeOrganization);
    if (!updatedOrganization) {
        throw new Ai16Exception({
            type: HttpError.NOT_FOUND,
            description: 'Organization does not exist'
        });
    }

    return updatedOrganization;
}

export const deleteOrganizationBySiren = async (email: string, siren: string): Promise<void> => {
    const organization = await getOrganizationOrThrow(siren);
    await checkIsUserRecruiterInOrganizationOrThrow(email, siren);

    await OrganizationRepository.deleteOrganizationBySiren(organization.siren);
    return;
}

export const getJobIds = async (email: string) => {
    return await OrganizationRepository.getJobIds(email);
}

export const createOffer = async (data: any, email: string): Promise<void> => {
    const siren: string = await getRecruiterSiren(email);

    if (!siren) {
        throw new Ai16Exception({
            type: HttpError.NOT_FOUND,
            description: "Impossible de trouver l'organisation liée à cet utilisateur."
        });
    }

    // this call might throw an exception
    await OfferRepository.createOffer(data);
}

export const updateOffer = async (parsedId: number, data: any): Promise<void> => {
    // this call might throw an exception
    await OfferRepository.updateJobOfferDetails(parsedId, data);
};

export const deleteOffer = async (cardId: number): Promise<void> => {
    // this call might throw an exception
    await OfferRepository.deleteOffer(cardId);
};

export const createJobDescription = async (data: any, email: string): Promise<void> => {
    const siren: string = await getRecruiterSiren(email);

    if (!siren) {
        throw new Ai16Exception({
            type: HttpError.NOT_FOUND,
            description: "Impossible de trouver l'organisation liée à cet utilisateur."
        });
    }

    // this call might throw an exception
    await OfferRepository.createJobDescription(data, siren)
}

export const getUsersAppliant = async (cardId: number): Promise<(User & { dateApplication?: string })[]> => {
    const users = await OfferRepository.getUsersAppliedToOffer(cardId);
    return users;
}