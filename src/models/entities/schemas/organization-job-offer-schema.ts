import {Currency, EmploymentStatus, Period, RequiredDocument} from "../organization";
import {OfferStatus} from "../../../helpers/types/card";

export const organizationUpdateOfferSchema = {
    type: 'object',
    properties: {
        jobType: {type: 'string', minLength: 1},
        jobName: {type: 'string', minLength: 1},
        employmentStatus: {
            type: 'string',
            enum: [...Object.values(EmploymentStatus)]
        },
        description: {type: 'string', minLength: 1},
        missions: {type: 'string', minLength: 1},
        workSchedule: {type: 'string', minLength: 1},
        salaryRange: {type: 'string', minLength: 1},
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
                enum: [...Object.values(RequiredDocument)],
                minLength: 1
            },
            uniqueItems: true,
            maxItems: 3,
        },
        validDate: {
            type: 'string',
            minLength: 1
        },
        cardId: {
            type: 'string',
            minLength: 1
        },
        additionalInfo: {
            type: 'string',
            minLength: 1,
        }
    },
    allOf: [
        {
            if: {
                properties: {offerStatus: {const: 'non publiée'}}
            },
            then: {
                required: ['offerStatus'],
            },
            else: {
                required: [
                    'jobType', 'jobName', 'employmentStatus',
                    'description', 'missions', 'workSchedule',
                    'salaryRange', 'salaryUnit', 'salaryPerPeriod',
                    'documents', 'validDate', 'cardId', 'offerStatus', 'additionalInfo'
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


export const organizationCreateJobSchema = {
    type: 'object',
    properties: {
        createOrganizationAction: {type: 'string', minLength: 1},
        jobType: {type: 'string', minLength: 1},
        jobName: {type: 'string', minLength: 1},
        employmentStatus: {
            type: 'string',
            enum: [...Object.values(EmploymentStatus)]
        },
        description: {type: 'string', minLength: 1},
        missions: {type: 'string', minLength: 1},
        workSchedule: {type: 'string', minLength: 1},
        salaryRange: {type: 'string', minLength: 1},
        salaryUnit: {
            type: 'string',
            enum: [...Object.values(Currency)]
        },
        salaryPerPeriod: {
            type: 'string',
            enum: [...Object.values(Period)]
        },
        documents: {
            type: 'array',
            items: {
                type: 'string',
                enum: [...Object.values(RequiredDocument)],
                minLength: 1
            },
            uniqueItems: true,
            maxItems: 3,
            minItems: 1
        },
        managerLastname: {type: 'string', minLength: 1},
        managerFirstname: {type: 'string', minLength: 1},
    },
    required: [
        'createOrganizationAction',
        'jobType',
        'jobName',
        'employmentStatus',
        'description',
        'missions',
        'workSchedule',
        'salaryRange',
        'salaryUnit',
        'salaryPerPeriod',
        'documents',
        'managerLastname',
        'managerFirstname'
    ],
    additionalProperties: false
};

export const organizationCreateOfferSchema = {
    type: 'object',
    properties: {
        createOrganizationAction: {type: 'string', minLength: 1},
        jobId: {type: 'string', minLength: 1},
        offerStatus: {type: 'string', minLength: 1},
        expirationDate: {type: 'string', minLength: 1},
        otherData: {type: 'string', minLength: 1}
    },
    allOf: [
        {
            if: {
                properties: {offerStatus: {const: 'non publiée'}}
            },
            then: {
                required: ['offerStatus'],
            },
            else: {
                required: [
                    'createOrganizationAction', 'jobId', 'offerStatus', 'expirationDate', 'otherData',
                ],
            }
        }
    ],
    additionalProperties: false,
}