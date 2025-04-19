import { login } from '/js/auth.js';

window.addEventListener("load", (event) => {
    document.getElementById("authentication-form").addEventListener("submit", async function (event) {
        event.preventDefault();

        const form = document.getElementById("authentication-form");
        const formData = new FormData(form);

        const inputData = Object.fromEntries(formData.entries());

        const response = await fetch("/api/auth/register/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(inputData),
        });

        const result = await response.json();

        if (result.type !== undefined && result.type.status >= 400) {
            const errorMessage = document.getElementById("error-message");
            errorMessage.innerHTML = result.description;
            return;
        }

        if (result.type.status === 202) {
            const loginResult = await login(formData.get("email"), formData.get("password"));

            if (loginResult.contents) {
                sessionStorage.setItem('accessToken', loginResult.contents.accessToken);
                window.location.href = '/candidate';
            }
        }
    });
});
