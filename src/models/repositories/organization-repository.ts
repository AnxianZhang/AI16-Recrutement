import { RowDataPacket } from "mysql2";
import { connectDatabase, disconnectDatabase } from "../configs/database";
import { JobOfferCardsData } from "../entities/organization";
import { Pool } from "mysql2/promise";
import {EN_VERSION_SORT_FILTERS, Filter, FilterGroupRequest, FilterGroupsTitle} from "../../helpers/types/filters";

export const getAllOrganizationOffers = async (): Promise<(JobOfferCardsData)[]> => {
    const connection: Pool = await connectDatabase();
    let rows: (RowDataPacket & JobOfferCardsData)[] = [];

    try {
        [rows] = await connection.execute<(RowDataPacket & JobOfferCardsData)[]>(`
            SELECT J.jobName                            AS jobTitle,
                   DATEDIFF(CURDATE(), O.publishedDate) AS publishedSince,
                   ORG.name                             AS organizationName,
                   ORG.headquarters                     AS organizationLocation
            FROM Offer O INNER JOIN jobdescription J ON O.jobId = J.id 
                         INNER JOIN organization ORG ON J.siren = ORG.siren
            WHERE O.publishedDate IS NOT NULL;
        `);

    } catch (error) {
        console.error(error);
        throw error;
    } finally {
        await disconnectDatabase();
    }

    return rows;
}

export const getAllOrganizationOffersWithFilters = async (filters: FilterGroupRequest): Promise<(JobOfferCardsData)[]> => {
    const connection: Pool = await connectDatabase();
    let rows: (RowDataPacket & JobOfferCardsData)[] = [];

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

    try {
        [rows] = await connection.execute<(RowDataPacket & JobOfferCardsData)[]>(`
            SELECT JD.jobName                           AS jobTitle,
                   DATEDIFF(CURDATE(), O.publishedDate) AS publishedSince,
                   ORG.name                             AS organizationName,
                   ORG.headquarters                     AS organizationLocation
            FROM Offer O INNER JOIN jobdescription JD ON O.jobId = JD.id
                         INNER JOIN organization ORG ON JD.siren = ORG.siren
            WHERE O.publishedDate IS NOT NULL ${whereCondition} ${orderByClause};
        `, params);

    } catch (error) {
        console.error(error);
        throw error;
    } finally {
        await disconnectDatabase();
    }

    return rows;
}