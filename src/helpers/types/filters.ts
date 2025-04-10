enum FilterTypes {
    RADIO_BUTTON = 'radio',
    CHECK_BOX = 'checkbox'
}

interface Filter {
    type: FilterTypes,
    name: string,
    imagePath?: string,
    entities: string[]
}

export const CANDIDATE_FILTERS: Filter[] = [
    {
        type: FilterTypes.RADIO_BUTTON,
        name: 'Tries',
        imagePath: 'images/filter.png',
        entities: ['Date (ordre croissant)', 'Distance', 'Adresse'],
    },
    {
        type: FilterTypes.CHECK_BOX,
        name: 'Types de métiers',
        imagePath: 'images/job.png',
        entities: ['Ingénieur logiciel', 'Ingénieur data R&D', 'Patissier', 'Enseignant', 'Doctorant']
    },
    {
        type: FilterTypes.CHECK_BOX,
        name: 'Tranches de salaires',
        imagePath: 'images/salary.png',
        entities: ['500 - 1000', '1000 - 1500', '1500 - 2000']
    }
]