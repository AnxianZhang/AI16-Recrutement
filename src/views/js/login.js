import { ApiCall } from "./events/api-call.js";

export const login = async (email, password) => {
    const inputData = {
        email, password
    };

    const response = await ApiCall.post('/api/auth/login/', JSON.stringify(inputData));

    return await response.json();
}