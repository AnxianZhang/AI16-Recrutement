interface Input {
    name: string;
    type: "password" | "text" | "number" | "email";
    placeholder: string;
};

export const connexionInputs: Input[][] = [
    [{
        name: "email",
        type: "email",
        placeholder: "E-mail",
    }],
    [{
        name: "password",
        type: "password",
        placeholder: "Mot de passe"
    }]
];

export const registrationInputs: Input[][] = [
    [{
        name: "lastName",
        type: "text",
        placeholder: "Nom",
    },
    {
        name: "firstName",
        type: "text",
        placeholder: "Prénom",
    }],
    [{
        name: "phoneNumber",
        type: "text",
        placeholder: "Téléphone",
    }],
    [{
        name: "email",
        type: "email",
        placeholder: "E-mail",
    }],
    [{
        name: "password",
        type: "password",
        placeholder: "Mot de passe"
    }]
];