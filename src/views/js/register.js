import { login } from "/js/auth.js";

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

        if(result.type !== undefined && result.type.status >= 400) {
            const errorMessage = document.getElementById("error-message");
            errorMessage.innerHTML = result.description;
        }

        if(result.type.status === 202) {
            const login = await login(formData.get("email"), formData.get("password"));

            if(login.contents) {
                sessionStorage.setItem('accessToken', result.contents.accessToken);
                console.log(sessionStorage.getItem('accessToken'))
            }
        }
    });
});