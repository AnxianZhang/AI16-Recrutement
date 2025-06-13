import archiver from 'archiver';
import fs from 'fs';
import path from "path";
import { JOB_APPLICATION_DIRECTORY } from '../../configs/env-constants';
import { Ai16Exception } from '../../helpers/types/http-response/ai16-Exception';
import { ErrorMessage } from '../../helpers/types/http-response/error-message';
import { HttpError } from '../../helpers/types/http-response/http-status';
import * as JobApplicationRepository from '../repositories/job-application-repository';
import * as OfferRepository from '../repositories/offer-repository';
import {
    getJobApplicationByIdPersonAndNumOffer,
    getJobApplicationExists
} from "../repositories/job-application-repository";

export const createJobApplication = async (idPerson: number, numOffer: number, filePaths: string[]) => {
    const offer = await OfferRepository.getOfferDetailsById(numOffer);
    if (!offer) {
        throw new Ai16Exception({
            type: HttpError.NOT_FOUND,
            description: ErrorMessage.JOB_DETAILS_NOT_FOUND,
        });
    }

    if (await JobApplicationRepository.getJobApplicationExists(idPerson, numOffer)) {
        throw new Ai16Exception({
            type: HttpError.CONFLICT,
            description: ErrorMessage.JOB_APPLICATION_ALREADY_EXISTS,
        });
    }

    await Promise.all(filePaths.map(filePath => {
        const fileName = path.basename(filePath);
        const finalPath = `${JOB_APPLICATION_DIRECTORY}\\offer-${numOffer}\\user-${idPerson}\\${fileName}`;
        uploadFile(filePath, `${finalPath}`);
        JobApplicationRepository.insertJobApplication(finalPath, idPerson, numOffer);
    }));
};

export const downloadJobApplication = async (idPerson: number, numOffer: number) => {
    const jobApplicationsFiles = await JobApplicationRepository.getJobApplicationByIdPersonAndNumOffer(idPerson, numOffer);
    if (jobApplicationsFiles.length === 0) {
        throw new Ai16Exception({
            type: HttpError.NOT_FOUND,
            description: ErrorMessage.JOB_APPLICATION_NOT_FOUND,
        });
    }

    const filesFullPaths = jobApplicationsFiles.map(jobApplicationsFiles => path.join(__dirname, '..', '..', '..') + '\\' + jobApplicationsFiles.attachedFilePath);
    return filesFullPaths;
}

const uploadFile = async (sourcePath: string, targetPath: string): Promise<void> => {
    const folderPath = path.dirname(targetPath);
    if (!fs.existsSync(folderPath)) {
        fs.mkdirSync(folderPath, {recursive: true});
    }

    const readStream = fs.createReadStream(sourcePath);
    const writeStream = fs.createWriteStream(targetPath);

    return new Promise((resolve, reject) => {
        readStream.pipe(writeStream);

        writeStream.on("finish", () => {
            fs.unlink(sourcePath, (err) => {
                if (err) {
                    reject(err);
                } else {
                    resolve();
                }
            });
        });

        writeStream.on("error", reject);
        readStream.on("error", reject);
    });
};

export const deleteMyApplication = async (idPerson: number, offerId: number) => {
    if (!await getJobApplicationExists(idPerson, offerId))
        throw new Ai16Exception({
            type: HttpError.NOT_FOUND,
            description: ErrorMessage.NO_ORGANISATION_FOUND
        });

    try {
        const files = await getJobApplicationByIdPersonAndNumOffer(idPerson, offerId);
        let baseFolder: string | null = null;

        for (const file of files) {
            const filePath = path.join(__dirname, '..', '..', '..', file.attachedFilePath);

            if (!baseFolder) {
                baseFolder = path.dirname(filePath);
            }

            await fs.promises.unlink(filePath);
        }

        if (baseFolder)
            await fs.promises.rmdir(baseFolder);

        await JobApplicationRepository.deleteJobApplication(idPerson, offerId);
    } catch (e) {
        throw e
    }
}