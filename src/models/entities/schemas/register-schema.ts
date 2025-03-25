
export const registerSchema = {
    type: 'object',
    properties: {
        email: { type: 'string', format: 'email' },
        password: { type: 'string', minLength: 12 },
        firstName: { type: 'string' },
        lastName: { type: 'string' },
        phoneNumber: { type: 'string' },
        siren: { type: 'string' },
    },
    required: ['email', 'password'],
    additionalProperties: false,
};
