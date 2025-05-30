import { Ai16Exception } from "../../helpers/types/http-response/ai16-Exception";
import { HttpError } from "../../helpers/types/http-response/http-status";
import { JobOfferDetails, RequiredDocument } from "../entities/organization";
import * as OrganizationRepository from "../repositories/offer-repository";

export const getJobOfferDetails = async (jobId: number): Promise<JobOfferDetails> => {
    const jobDetails = await OrganizationRepository.getJobOfferDetailsById(jobId);
    if(!jobDetails) {
        throw new Ai16Exception({
            type: HttpError.NOT_FOUND,
            description: 'Job offer does not exist'
        });
    }
    return jobDetails;
}

export const getRequiredDocuments = async (jobId: number): Promise<RequiredDocument[]> => {
    const requiredDocuments = await OrganizationRepository.getJobRequiredDocumentById(jobId);
    if(requiredDocuments.length === 0) {
        throw new Ai16Exception({
            type: HttpError.NOT_FOUND,
            description: 'No documents does not exist'
        });
    }

    return requiredDocuments;
}

export const zipJobApplicationFiles = async (jobId: number): Promise<any> => {
    const requiredDocuments = await getRequiredDocuments(jobId);
    requiredDocuments[0]
}