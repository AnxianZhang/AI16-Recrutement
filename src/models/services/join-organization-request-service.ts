import { Ai16Exception } from "../../helpers/types/http-response/ai16-Exception";
import { HttpError } from "../../helpers/types/http-response/http-status";
import { OrganizationRequest, OrganizationRequestStatus } from '../entities/organization';
import * as JoinOrganizationRequestRepository from '../repositories/join-organization-request-repository';
import * as OrganizationRepository from '../repositories/organization-repository';
import * as EmailService from './email-service';
import * as UserService from './user-service';
import * as UserRepository from "../repositories/user-repository";

export const createJoinOrganizationRequest = async (idRecruiter: number, email: string, siren: string) => {
    const existingJoinRequest = await JoinOrganizationRequestRepository.getJoinOrganizationRequestByUserAndSiren(idRecruiter, siren);
    const organization = await OrganizationRepository.getOrganizationBySiren(siren);

    if (!organization) {
        throw new Ai16Exception({
            type: HttpError.NOT_FOUND,
            description: "Organization not found",
        });
    }

    if (existingJoinRequest) {
        throw new Ai16Exception({
            type: HttpError.CONFLICT,
            description: "Join request already exists",
        });
    }

    await JoinOrganizationRequestRepository.insertJoinOrganizationRequest(
        idRecruiter,
        siren,
        OrganizationRequestStatus.PENDING
    );
};

export const getAllOrganizationRequests = async (): Promise<(OrganizationRequest & { fullName: string })[]> => {
    return await JoinOrganizationRequestRepository.getAllJoinOrganizationRequests();
}

export const acceptJoinOrganizationRequest = async (idRequest: number) => {
    const organizationRequest = await JoinOrganizationRequestRepository.getJoinOrganizationRequestById(idRequest);
    if (!organizationRequest) {
        throw Error("The organization request does not exists");
    }

    const recruiter = await UserService.getUserById(organizationRequest.idUser);

    await JoinOrganizationRequestRepository.updateJoinOrganizationRequestStatusById(idRequest, OrganizationRequestStatus.ACCEPTED);
    await UserRepository.updateUserToRecruiterByIdPerson(organizationRequest.idUser, organizationRequest.siren)

    const mailOptions = {
        to: "gadanxianzhang@gmail.com", // TODO: change to put recruiter's email
        subject: "Your organization has been accepted",
        template: "new-organization-created",
        context: {
            firstName: recruiter.firstName,
            lastName: recruiter.lastName,
        }
    };

    EmailService.sendEmail(mailOptions);
}

export const refuseJoinOrganizationRequest = async (idRequest: number) => {
    const organizationRequest = await JoinOrganizationRequestRepository.getJoinOrganizationRequestById(idRequest);
    if (!organizationRequest) {
        throw Error("The organization request does not exists");
    }

    // can throw an exception if not exists
    await JoinOrganizationRequestRepository.updateJoinOrganizationRequestStatusById(idRequest, OrganizationRequestStatus.REJECTED);
}