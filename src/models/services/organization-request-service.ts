import { EMAIL_PLATEFORM } from '../../configs/env-constants';
import {JobOfferCardsData, OrganizationRequest} from '../entities/organization';
import * as OrganizationRequestRepository from '../repositories/organization-request-repository';
import * as EmailService from '../services/email-service';

export const createOrganizationRequest = async (idRecruiter: number, emailRecruiter: string, organizationData: {name: string, siren: string, headquarters: string, typeOrganization: string} ) => {
    const sirens = await OrganizationRequestRepository.getOrganizationRequestsSiren();

    if(sirens.includes(organizationData.siren)) {
        throw Error('Siren already exists');
    }

    const organizationRequest: OrganizationRequest = {
        idRecruiter,
        ...organizationData
    };

    const mailOptions = {
        to: EMAIL_PLATEFORM,
        subject: "Organization Request",
        template: "new-organization-request",
        context: {
            requester: emailRecruiter,
            siren: organizationRequest.siren,
            name: organizationRequest.name,
            headquarters: organizationRequest.headquarters,
            typeOrganization: organizationRequest.typeOrganization
        }
    };

    EmailService.sendEmail(mailOptions);
    await OrganizationRequestRepository.insertOrganizationRequest(organizationRequest);
}

export const getAllOrganizationRequests = async () : Promise<(OrganizationRequest & {fullName: string})[]> => {
    return await OrganizationRequestRepository.getAllOrganizationRequests();
}

export const getAllOrganizationOffers = async (): Promise<JobOfferCardsData[]> =>{
    return await OrganizationRequestRepository.getAllOrganizationOffers();
}

export const getOrganizationRequestById = async(idRequest: number) => {
    return await OrganizationRequestRepository.getOrganizationRequestById(idRequest);
}