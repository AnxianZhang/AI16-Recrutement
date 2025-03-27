import {OrganizationRequest} from '../entities/organization-request';
import * as OrganizationRequestRepository from '../repositories/organization-request-repository';
import * as EmailService from '../services/email-service';

export const createOrganizationRequest = async (idRecruiter: number, organizationData: {name: string, siren: string, headquarters: string, typeOrganization: string} ) => {
    const sirens = await OrganizationRequestRepository.getOrganizationRequestsSiren();
    
    if(sirens.includes(organizationData.siren)) {
        throw Error('Siren already exists');
    }

    const organizationRequest: OrganizationRequest = {
        idRecruiter,
        ...organizationData
    };

    EmailService.sendEmail({
    });
    await OrganizationRequestRepository.insertOrganizationRequest(organizationRequest);
}

export const getOrganizationRequestById = async(idRequest: number) => {
    return await OrganizationRequestRepository.getOrganizationRequestById(idRequest);
}