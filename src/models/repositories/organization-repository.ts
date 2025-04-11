import { RowDataPacket } from "mysql2";
import { connectDatabase, disconnectDatabase } from "../configs/database";
import { JobOfferCardsData } from "../entities/organization";
import { Pool } from "mysql2/promise";
import { FormRequest } from "../../controllers/types/form-request";
import { CANDIDATE_FILTERS, Filter, FilterGroupesTitle, FilterTypes } from "../../helpers/types/filters";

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

export const getAllOrganizationOffersWithFilters = async (filters: { name: Filter }): Promise<(JobOfferCardsData)[]> => {
    const connection: Pool = await connectDatabase();
    let rows: (RowDataPacket & JobOfferCardsData)[] = [];

    const sortClause: string = `ORDER BY `

    // const whereClause: string[] = filters.map((filter :FormRequest) => {
    //     if (filter.name !== FilterGroupesTitle.SORT)
    //         `${}`
    // })

    try {
        [rows] = await connection.execute<(RowDataPacket & JobOfferCardsData)[]>(`
            
            `);

    } catch (error) {
        console.error(error);
        throw error;
    } finally {
        await disconnectDatabase();
    }

    return rows;
}