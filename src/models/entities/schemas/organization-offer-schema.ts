import {Currency, EmploymentStatus, Period, RequiredDocument} from "../organization";
import {OfferStatus} from "../../../helpers/types/card";

export const organizationOfferSchema = {
    type: 'object',
    properties: {
        jobType: { type: 'string' },
        jobName: { type: 'string' },
        employmentStatus: {
            type: 'string',
            enum: [...Object.values(EmploymentStatus)]
        },
        description: { type: 'string' },
        missions: { type: 'string' },
        workSchedule: { type: 'string' },
        salaryRange: { type: 'string' },
        salaryUnit: {
            type: 'string',
            enum: [...Object.values(Currency)]
        },
        salaryPerPeriod: {
            type: 'string',
            enum: [...Object.values(Period)]
        },
        offerStatus: {
            type: 'string',
            enum: [...Object.values(OfferStatus)]
        },
        documents: {
            type: 'array',
            items: {
                type: 'string',
                enum: [...Object.values(RequiredDocument)]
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
