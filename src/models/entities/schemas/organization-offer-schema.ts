export const organizationOfferSchema = {
    type: 'object',
    properties: {
        jobType: { type: 'string' },
        jobName: { type: 'string' },
        employmentStatus: {
            type: 'string',
            enum: ['Alternant', 'Cadre', 'CDD', 'Stage', 'Temps partiel']
        },
        description: { type: 'string' },
        missions: { type: 'string' },
        workSchedule: { type: 'string' },
        salaryRange: { type: 'string' },
        salaryUnit: {
            type: 'string',
            enum: ['Euros', 'Dollars', 'Yuan', 'Yen']
        },
        salaryPerPeriod: {
            type: 'string',
            enum: ['Mois', 'Jour', 'Heure']
        },
        offerStatus: {
            type: 'string',
            enum: ['publiée', 'non publiée', 'expirée']
        },
        documents: {
            type: 'array',
            items: {
                type: 'string',
                enum: ['CV', 'Lettre de motivation', 'Pièce d\'identité']
            },
            uniqueItems: true,
            maxItems: 3,
        },
        validDate: {
            type: 'string',
        },
        cardId: {
            type: 'string'
        }
    },
    allOf: [
        {
            if: {
                properties: { offerStatus: { const: 'non publiée' } }
            },
            then: {
                required: ['offerStatus'],
            },
            else: {
                required: [
                    'jobType', 'jobName', 'employmentStatus',
                    'description', 'missions', 'workSchedule',
                    'salaryRange', 'salaryUnit', 'salaryPerPeriod',
                    'documents', 'validDate', 'cardId', 'offerStatus'
                ],
                properties: {
                    documents: {
                        minItems: 1
                    }
                }
            }
        }
    ],
    additionalProperties: false
};
