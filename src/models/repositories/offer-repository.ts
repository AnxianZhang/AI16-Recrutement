import { RowDataPacket } from "mysql2";
import { Pool } from "mysql2/promise";
import { EN_VERSION_SORT_FILTERS, Filter, FilterGroupMapper, FilterGroupsTitle } from "../../helpers/types/filters";
import { connectDatabase, toSQLValues } from "../configs/database";
import { RequiredDocument, JobOfferDetails } from "../entities/organization";
import fs from 'fs';

const SELECT_ALL_OFFERS: string = `
    SELECT JD.jobName                           AS name,
           DATEDIFF(CURDATE(), O.publishedDate) AS publishedSince,
           ORG.name                             AS subName,
           ORG.headquarters                     AS address,
           O.jobId                              AS cardId
    FROM Offer O INNER JOIN jobdescription JD ON O.jobId = JD.id
                 INNER JOIN organization ORG ON JD.siren = ORG.siren
    WHERE O.publishedDate IS NOT NULL
`;

export const getAllOffersWithFiltersQuery = (filters: FilterGroupMapper): { query: string; params: (string | number)[] } => {
    let orderByClause: string = '';
    const orderByFiled: string | undefined = filters[FilterGroupsTitle.SORT]?.entities.pop();

    if (orderByFiled){
        orderByClause = `ORDER BY ${EN_VERSION_SORT_FILTERS[orderByFiled]}`
        delete filters[FilterGroupsTitle.SORT];
    }

    const params: (string | number)[] = [];
    let whereCondition: string = Object.entries(filters).map(([group, filter]: [string, Filter]): string => {
        if (group === FilterGroupsTitle.JOB_TYPES) {
            const placeholders: string = filter.entities.map((): string => '?').join(', ');
            params.push(...filter.entities);
            return `(JD.salaryPerPeriod = 'Mois' AND JD.jobType IN (${placeholders}))`;
        }

        if (group === FilterGroupsTitle.SALARY_BANDS_MONTHS) {
            const ranges: string [] = filter.entities.map((range: string) => {
                const [min, max]: number[] = range.split('-').map(num => Number(num.trim()));
                params.push(min, max);
                return `(JD.salaryRange BETWEEN ? AND ?)`;
            });
            return `(${ranges.join(' OR ')})`;
        }

        return '';
    }).filter(Boolean).join(' AND ');

    if (whereCondition) whereCondition = `AND ${whereCondition}`

    return {
        query: `${SELECT_ALL_OFFERS} ${whereCondition} ${orderByClause}`,
        params
    }
}

export const getJobRequiredDocumentById = async (jobId: number): Promise<RequiredDocument[]> => {
    const connection: Pool = await connectDatabase();

    try {
        const [documents] = await connection.execute<(RowDataPacket & RequiredDocument)[]>(
            `
            SELECT d.documentName
            FROM jobdescription as j
            INNER JOIN RequiredDocument AS d ON d.jobId = j.id
            WHERE d.jobId = ?
            `, toSQLValues(jobId)
        );

        return documents.map(document => document.documentName);
    } catch (error) {
        throw error;
    }
    
}

export const getJobOfferDetailsById = async (jobId: number): Promise<JobOfferDetails | undefined> => {
    const connection: Pool = await connectDatabase();
    let jobOfferDetails: (RowDataPacket & JobOfferDetails)[] = [];

    try {
        [jobOfferDetails] = await connection.execute<(RowDataPacket & JobOfferDetails)[]>(
            `SELECT 
                j.id, 
                j.siren, 
                j.jobName, 
                j.jobType, 
                j.employmentStatus, 
                j.idManager, 
                j.workSchedule, 
                j.jobDescription, 
                j.missions,
                j.salaryRange, 
                j.salaryPerPeriod, 
                j.salaryUnit, 
                o.name AS 'organizationName', 
                o.headquarters
            FROM jobdescription as j
            INNER JOIN organization AS o on j.siren = o.siren
            WHERE j.id = ?;`, toSQLValues(jobId)
        );

        const [documents] = await connection.execute<(RowDataPacket & RequiredDocument)[]>(
            `
            SELECT d.documentName
            FROM jobdescription as j
            INNER JOIN RequiredDocument AS d ON d.jobId = j.id
            WHERE d.jobId = ?
            `, toSQLValues(jobOfferDetails[0].id)
        );
        jobOfferDetails[0].requiredDocuments = documents.map(document => document.documentName);

    } catch (error) {
        throw error;
    }

    return jobOfferDetails.length > 0 ? jobOfferDetails[0] : undefined;
}