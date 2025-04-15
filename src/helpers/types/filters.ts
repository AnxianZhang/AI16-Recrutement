export type FilterGroupRequest = {
    [key in FilterGroupsTitle]?: Filter;
};

export enum FilterTypes {
    RADIO_BUTTON = 'radio',
    CHECK_BOX = 'checkbox'
}

export enum FilterGroupsTitle {
    SORT = 'Tries',
    JOB_TYPES = 'Types de métiers',
    SALARY_BANDS_MONTHS = 'Tranches de salaires par mois'
}

export interface Filter {
    type: FilterTypes,
    groupTitle: FilterGroupsTitle,
    imagePath?: string,
    entities: string[]
}

enum SortFilter {
    DATE_PUB = 'Date de publication',
    DISTANCE = 'Distance',
    ADDRESS = 'Adresse',
}

export const EN_VERSION_SORT_FILTERS: { [key: string]: string } = {
    [SortFilter.DATE_PUB]: 'publishedDate',
    [SortFilter.DISTANCE]: '1', // TODO: ???
    [SortFilter.ADDRESS]: 'headquarters'
}

export const CANDIDATE_FILTERS: Filter[] = [
    {
        type: FilterTypes.RADIO_BUTTON,
        groupTitle: FilterGroupsTitle.SORT,
        imagePath: 'images/filter.png',
        entities: [...Object.values(SortFilter)],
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
]