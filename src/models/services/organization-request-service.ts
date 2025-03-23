import { OrganizationRequest } from '../entities/organization-request';
import * as OrganizationRequestRepository from '../repositories/organization-request-repository';

export const createOrganizationRequest = async (idRecruiter: number, name: string, siren: string, headquarters: string, typeOrganization: string) => {
    const sirens = await OrganizationRequestRepository.getOrganizationRequestsSiren();
    
    if(sirens.includes(siren)) {
        throw Error('Siren already exists');
    }

    const organizationRequest: OrganizationRequest = {
        idRecruiter,
        name,
        siren,
        headquarters,
        typeOrganization
    };

    await OrganizationRequestRepository.insertOrganizationRequest(organizationRequest);
}

export const getOrganizationRequestById = async(idRequest: number) => {
    const organizationRequest = await OrganizationRequestRepository.getOrganizationRequestById(idRequest);
    return organizationRequest;
}