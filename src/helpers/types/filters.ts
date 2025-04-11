export enum FilterTypes {
    RADIO_BUTTON = 'radio',
    CHECK_BOX = 'checkbox'
}

export enum FilterGroupesTitle{
    SORT = 'Tries',
    JOB_TYPES = 'Types de métiers',
    SALARY_BANDS = 'Tranches de salaires'
}

export interface Filter {
    type: FilterTypes,
    groupeTitle: FilterGroupesTitle,
    imagePath?: string,
    entities: string[]
}

export const CANDIDATE_FILTERS: Filter[] = [
    {
        type: FilterTypes.RADIO_BUTTON,
        groupeTitle: FilterGroupesTitle.SORT,
        imagePath: 'images/filter.png',
        entities: ['Date (ordre croissant)', 'Distance', 'Adresse'],
    },
    {
        type: FilterTypes.CHECK_BOX,
        groupeTitle: FilterGroupesTitle.JOB_TYPES,
        imagePath: 'images/job.png',
        entities: ['Ingénieur logiciel', 'Ingénieur data R&D', 'Patissier', 'Enseignant', 'Doctorant']
    },
    {
        type: FilterTypes.CHECK_BOX,
        groupeTitle: FilterGroupesTitle.SALARY_BANDS,
        imagePath: 'images/salary.png',
        entities: ['500 - 1000', '1000 - 1500', '1500 - 2000']
    }
]