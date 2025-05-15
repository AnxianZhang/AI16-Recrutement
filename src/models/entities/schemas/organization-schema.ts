
export const organizationSchema = {
    type: 'object',
    properties: {
        name: { type: 'string' },
        headquarters: { type: 'string' },
        typeOrganization: { type: 'string' },
    },
    required: ['name', 'headquarters', 'typeOrganization'],
    additionalProperties: false,
};