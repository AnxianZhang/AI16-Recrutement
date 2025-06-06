import { EN_VERSION_SORT_FILTERS, Filter, FilterGroupMapper, FilterGroupsTitle } from "../../../helpers/types/filters";

import { PaginateQuery } from "./paginate-query";
import { UserEssentialData } from "../../entities/user";

export type FilterBuilderConstructor = new (filterGroupMapper: FilterGroupMapper, user?: UserEssentialData) => FilterBuilder;

export abstract class FilterBuilder {
    protected sqlQueryParams: (string | number)[];

    constructor(protected filterGroupMapper: FilterGroupMapper, protected user?: UserEssentialData) {
        this.sqlQueryParams = [];
    }

    public buildSqlStatement(): PaginateQuery {
        let orderByClause: string = '';
        const orderByFiled: string | undefined = this.filterGroupMapper[FilterGroupsTitle.SORT]?.entities.pop();

        if (orderByFiled) {
            orderByClause = `ORDER BY ${EN_VERSION_SORT_FILTERS[orderByFiled]}`
            delete this.filterGroupMapper[FilterGroupsTitle.SORT];
        }

        let whereCondition: string = Object.entries(this.filterGroupMapper).map(([group, filter]: [string, Filter]): string =>
            this.constructWhereClause(group, filter)
        ).filter(Boolean).join(' AND ');


        if (whereCondition) whereCondition = `AND ${whereCondition}`


        return {
            query: `${this.defaultQuery()} ${whereCondition} ${orderByClause}`,
            params: this.sqlQueryParams
        };
    }

    protected abstract defaultQuery(): string;

    protected abstract constructWhereClause(group: string, filter: Filter): string;
}

export class OfferFilterBuilder extends FilterBuilder {
    protected override defaultQuery(): string {
        return `
            SELECT JD.jobName                           AS name,
                   DATEDIFF(CURDATE(), O.publishedDate) AS publishedSince,
                   ORG.name                             AS subName,
                   ORG.headquarters                     AS address,
                   O.num                                AS cardId
            FROM Offer O
                     INNER JOIN jobdescription JD ON O.jobId = JD.id
                     INNER JOIN organization ORG ON JD.siren = ORG.siren
            WHERE O.publishedDate IS NOT NULL
        `;
    }

    protected override constructWhereClause(group: string, filter: Filter): string {
        if (group === FilterGroupsTitle.JOB_TYPES) {
            const placeholders: string = filter.entities.map((): string => '?').join(', ');
            this.sqlQueryParams.push(...filter.entities);
            return `(JD.salaryPerPeriod = 'Mois' AND JD.jobType IN (${placeholders}))`;
        }

        if (group === FilterGroupsTitle.SALARY_BANDS_MONTHS) {
            const ranges: string[] = filter.entities.map((range: string) => {
                const [min, max]: number[] = range.split('-').map(num => Number(num.trim()));
                this.sqlQueryParams.push(min, max);
                return `(JD.salaryRange BETWEEN ? AND ?)`;
            });
            return `(${ranges.join(' OR ')})`;
        }

        return '';
    }
}

export class ManageUserFilterBuilder extends FilterBuilder {
    protected override defaultQuery(): string {
        return `
            SELECT CONCAT(P.lastName, ' ', P.firstName) AS name, U.userType as subName, U.email, U.status, U.idPerson AS cardId
            FROM person P
                     INNER JOIN user U ON P.idPerson = U.idPerson
        `;
    }

    protected override constructWhereClause(group: string, filter: Filter): string {
        if (group === FilterGroupsTitle.USER_STATUS) {
            const placeholders: string = filter.entities.map((): string => '?').join(', ');
            this.sqlQueryParams.push(...filter.entities);
            return `(U.status IN (${placeholders}))`;
        }
        return '';
    }

}

// TODO
export class ManageOrganizationFilterBuilder extends FilterBuilder {
    protected override constructWhereClause(group: string, filter: Filter): string {
        return '';
    }

    protected override defaultQuery(): string {
        return `
            SELECT JD.jobName                           AS name,
                   DATEDIFF(CURDATE(), O.publishedDate) AS publishedSince,
                   O.jobId                              AS cardId
            FROM Offer O
                     INNER JOIN jobdescription JD ON O.jobId = JD.id
                     INNER JOIN organization ORG ON JD.siren = ORG.siren
            WHERE O.publishedDate IS NOT NULL
        `;
    }
}

export class OrganizationFilterBuilder extends OfferFilterBuilder {
    protected override defaultQuery(): string {
        return `
            SELECT JD.jobName                           AS name,
                   DATEDIFF(CURDATE(), O.publishedDate) AS publishedSince,
                   ORG.name                             AS subName,
                   ORG.headquarters                     AS address,
                   O.num                                AS cardId,
                   O.status                             AS offerStatus
            FROM Offer O,
                 jobdescription JD,
                 organization ORG,
                 user U
            WHERE O.jobId = JD.id
              AND JD.siren = ORG.siren
              AND ORG.siren = U.siren
              AND O.publishedDate IS NOT NULL
              AND U.idPerson = ?
        `;
    }

    protected override constructWhereClause(group: string, filter: Filter): string {
        const offerWhereClause: string = super.constructWhereClause(group, filter);

        if (group === FilterGroupsTitle.OFFER_STATUS) {
            const placeholders: string = filter.entities.map((): string => '?').join(', ');
            this.sqlQueryParams.push(...filter.entities);
            return `(O.status IN (${placeholders}))`;
        }

        if (offerWhereClause)
            return offerWhereClause;

        return '';
    }

    override buildSqlStatement(): PaginateQuery {
        const data: PaginateQuery = super.buildSqlStatement();

        if (this.user?.idPerson)
            data.params.unshift(this.user.idPerson);

        return data;
    }
}

export class OfferCandidateFilterBuilder extends OfferFilterBuilder {
    protected override defaultQuery(): string {
        return `SELECT DISTINCT JD.jobName                           AS name,
                   DATEDIFF(CURDATE(), O.publishedDate) AS publishedSince,
                   ORG.name                             AS subName,
                   ORG.headquarters                     AS address,
                   O.num                                AS cardId
            FROM Offer O
                     INNER JOIN jobdescription JD ON O.jobId = JD.id
                     INNER JOIN organization ORG ON JD.siren = ORG.siren
                     INNER JOIN attachment ATT ON ATT.offerNum = O.num
            WHERE O.publishedDate IS NOT NULL AND ATT.idPerson = ?`;
    }

    protected override constructWhereClause(group: string, filter: Filter): string {
        const offerWhereClause: string = super.constructWhereClause(group, filter);

        if (group === FilterGroupsTitle.OFFER_STATUS) {
            const placeholders: string = filter.entities.map((): string => '?').join(', ');
            this.sqlQueryParams.push(...filter.entities);
            return `(O.status IN (${placeholders}))`;
        }

        if (offerWhereClause)
            return offerWhereClause;

        return '';
    }

    override buildSqlStatement(): PaginateQuery {
        const data: PaginateQuery = super.buildSqlStatement();

        if (this.user?.idPerson)
            data.params.unshift(this.user.idPerson);

        return data;
    }
}