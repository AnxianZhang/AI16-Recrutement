import { EMAIL_PLATEFORM } from '../../configs/env-constants';
import { Ai16Exception } from "../../helpers/types/http-response/ai16-Exception";
import { ErrorMessage } from '../../helpers/types/http-response/error-message';
import { HttpError } from "../../helpers/types/http-response/http-status";
import { OrganizationRequest, OrganizationRequestStatus } from '../entities/organization';
import * as OrganizationRepository from '../repositories/organization-repository';
import * as UserRepository from '../repositories/user-repository';
import * as OrganizationRequestRepository from '../repositories/organization-request-repository';
import * as EmailService from '../services/email-service';
import * as OrganizationService from '../services/organization-service';
import * as UserService from '../services/user-service';

export const createOrganizationRequest = async (idRecruiter: number, emailRecruiter: string, organizationData: {name: string, siren: string, headquarters: string, typeOrganization: string} ) => {
    const organizationRequests = await OrganizationRequestRepository.getOrganizationRequestBySiren(organizationData.siren);
    const organizations = await OrganizationRepository.getOrganizationBySiren(organizationData.siren);

    if(organizationRequests || organizations) {
        throw new Ai16Exception({
            type: HttpError.CONFLICT,
            description: 'Siren already exists'
        });
    }

    const organizationRequest: OrganizationRequest = {
        idRecruiter,
        status: OrganizationRequestStatus.PENDING,
        ...organizationData
    };

    const mailOptions = {
        to: EMAIL_PLATEFORM,
        subject: "Your organization is created",
        template: "new-organization-request",
        context: {
            requester: emailRecruiter,
            siren: organizationRequest.siren,
            name: organizationRequest.name,
            headquarters: organizationRequest.headquarters,
            typeOrganization: organizationRequest.typeOrganization
        }
    };

    await OrganizationRequestRepository.insertOrganizationRequest(organizationRequest);
    // EmailService.sendEmail(mailOptions);
}

export const getAllOrganizationRequests = async () : Promise<(OrganizationRequest & {fullName: string})[]> => {
    return await OrganizationRequestRepository.getAllOrganizationRequests();
}

export const getAllPendingOrganizationRequests = async () : Promise<(OrganizationRequest & {fullName: string})[]> => {
    return await OrganizationRequestRepository.getAllOrganizationRequestsByStatus(OrganizationRequestStatus.PENDING);
}

export const getOrganizationRequestById = async(idRequest: number) => {
    const organizationRequest = await OrganizationRequestRepository.getOrganizationRequestById(idRequest);
    if(!organizationRequest) {
        throw new Ai16Exception({
            type: HttpError.CONFLICT,
            description: ErrorMessage.NO_ORGANISATION_REQUEST_FOUND,
        });
    }

    return organizationRequest;
}


export const acceptOrganizationRequest = async (idRequest: number) => {
    const organizationRequest = await OrganizationRequestRepository.getOrganizationRequestById(idRequest);
    if(!organizationRequest) {
        throw Error("The organization request does not exists");
    }
    
    const recruiter = await UserService.getUserById(organizationRequest.idRecruiter);

    // Update Organization request, can throw an exception if not exists
    await OrganizationRequestRepository.updateOrganizationRequestStatusById(idRequest, OrganizationRequestStatus.ACCEPTED);
    await OrganizationService.createOrganization(
        organizationRequest.name,
        organizationRequest.siren,
        organizationRequest.headquarters,
        organizationRequest.typeOrganization,
    );
    await UserRepository.updateUserToRecruiterByIdPerson(recruiter.idPerson!, organizationRequest.siren)

    const mailOptions = {
        to: "ouistitive@gmail.com", // TODO: change to put recruiter's email
        subject: "Your organization has been accepted",
        template: "new-organization-created",
        context: {
            firstName: recruiter.firstName,
            lastName: recruiter.lastName,
        }
    };

    EmailService.sendEmail(mailOptions);
}

export const refuseOrganizationRequest = async (idRequest: number) => {
    const organizationRequest = await OrganizationRequestRepository.getOrganizationRequestById(idRequest);
    if(!organizationRequest) {
        throw Error("The organization request does not exists");
    }
    
    // Update Organization request, can throw an exception if not exists
    await OrganizationRequestRepository.updateOrganizationRequestStatusById(idRequest, OrganizationRequestStatus.REJECTED);
}