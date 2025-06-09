import {OfferStatus} from "./card";

export type Mapper = {}

export type FilterGroupMapper = {
    [key in FilterGroupsTitle]?: Filter;
} & Mapper;

export enum FilterTypes {
    RADIO_BUTTON = 'radio',
    CHECK_BOX = 'checkbox'
}

export enum FilterGroupsTitle {
    // Offer groups
    SORT = 'Tries',
    JOB_TYPES = 'Types de métiers',
    SALARY_BANDS_MONTHS = 'Tranches de salaires par mois',

    // ManageUser groups
    USER_STATUS = 'status',
    //USER_CREATION = 'createdAt',

    // Organization offers
    OFFER_STATUS = "Status de l'offre",

    // Manage join request
    JOIN_REQUEST_STATUS = "Status de la demande",
}

export interface Filter {
    type: FilterTypes,
    groupTitle: FilterGroupsTitle,
    imagePath?: string,
    entities: string[]
}

enum OfferSortFilter {
    DATE_PUB = 'Date de publication',
    DISTANCE = 'Distance',
    ADDRESS = 'Adresse',
}

enum ManageUserSortFilter {
    FIRST_NAME = 'Prénom',
    LAST_NAME = 'Nom'
}

enum JoinOrganizationSortFilter {
    ACCEPTED = 'Accepter',
    REJECTED = 'Refuser',
    PENDING = 'En attente'
}

export const EN_VERSION_SORT_FILTERS: { [key: string]: string } = {
    // Offer
    [OfferSortFilter.DATE_PUB]: 'publishedDate',
    [OfferSortFilter.DISTANCE]: '1', // TODO: ???
    [OfferSortFilter.ADDRESS]: 'headquarters',

    // Manage user
    [ManageUserSortFilter.FIRST_NAME]: 'firstName',
    [ManageUserSortFilter.LAST_NAME]: 'lastName',
}

export const CANDIDATE_FILTERS: Filter[] = [
    {
        type: FilterTypes.RADIO_BUTTON,
        groupTitle: FilterGroupsTitle.SORT,
        imagePath: 'images/filter.png',
        entities: [...Object.values(OfferSortFilter)],
    },
    {
        type: FilterTypes.CHECK_BOX,
        groupTitle: FilterGroupsTitle.JOB_TYPES,
        imagePath: 'images/job.png',
        entities: ['Ingénierie', 'Intelligence Artificielle', 'Statistique', 'Cyber sécurité', 'Informatique']
    },
    {
        type: FilterTypes.CHECK_BOX,
        groupTitle: FilterGroupsTitle.SALARY_BANDS_MONTHS,
        imagePath: 'images/salary.png',
        entities: ['0 - 500', '500 - 1000', '1000 - 1500', '1500 - 2000']
    }
];

export const MANAGE_USER_FILTERS: Filter[] = [
    {
        type: FilterTypes.RADIO_BUTTON,
        groupTitle: FilterGroupsTitle.SORT,
        imagePath: 'images/filter.png',
        entities: [...Object.values(ManageUserSortFilter)],
    },
    {
        type: FilterTypes.CHECK_BOX,
        groupTitle: FilterGroupsTitle.USER_STATUS,
        imagePath: 'images/job.png',
        entities: ['actif', 'inactif'],
    },
];

export const MANAGE_OFFER_FILTERS: Filter[] = [
    ...CANDIDATE_FILTERS,
    {
        type: FilterTypes.CHECK_BOX,
        groupTitle: FilterGroupsTitle.OFFER_STATUS,
        imagePath: 'images/job.png',
        entities: [...Object.values(OfferStatus)]
    }
];

export const MANAGE_JOIN_ORGANIZATION_REQUEST: Filter[] = [
    {
        type: FilterTypes.RADIO_BUTTON,
        groupTitle: FilterGroupsTitle.SORT,
        imagePath: 'images/filter.png',
        entities: [...Object.values(ManageUserSortFilter)],
    },
    {
        type: FilterTypes.CHECK_BOX,
        groupTitle: FilterGroupsTitle.JOIN_REQUEST_STATUS,
        imagePath: 'images/job.png',
        entities: [...Object.values(JoinOrganizationSortFilter)]
    }
]