import { login } from '/js/login.js';
import { ApiCall } from "./events/api-call";

window.addEventListener("load", (event) => {
    document.getElementById("authentication-form").addEventListener("submit", async function (event) {
        event.preventDefault();

        const form = document.getElementById("authentication-form");
        const formData = new FormData(form);

        const inputData = Object.fromEntries(formData.entries());

        const response = await ApiCall.post('/api/auth/register/', JSON.stringify(inputData))

        const result = await response.json();

        if (result.type && result.type.status >= 400) {
            const errorMessage = document.getElementById("error-message");
            errorMessage.innerHTML = result.description;
            return;
        }

        if (result.type.status === 202) {
            const loginResult = await login(formData.get("email"), formData.get("password"));

            if (loginResult.type.status === 201) {
                window.location.href = loginResult.contents.url;
            }
        }
    });
});
