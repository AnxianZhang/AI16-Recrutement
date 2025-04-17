import { EMAIL_PLATEFORM } from '../../configs/env-constants';
import { OrganizationRequest } from '../entities/organization';
import * as OrganizationRequestRepository from '../repositories/organization-request-repository';
import * as EmailService from '../services/email-service';
import {Ai16Exception} from "../../helpers/types/http-response/ai16-Exception";
import {HttpError} from "../../helpers/types/http-response/http-status";

export const createOrganizationRequest = async (idRecruiter: number, emailRecruiter: string, organizationData: {name: string, siren: string, headquarters: string, typeOrganization: string} ) => {
    const sirens = await OrganizationRequestRepository.getOrganizationRequestsSiren();

    if(sirens.includes(organizationData.siren)) {
        throw new Ai16Exception({
            type: HttpError.CONFLICT,
            description: 'Siren already exists'
        });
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

export const getOrganizationRequestById = async(idRequest: number) => {
    return await OrganizationRequestRepository.getOrganizationRequestById(idRequest);
}