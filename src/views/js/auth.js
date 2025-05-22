import {login} from '/js/login.js';

window.addEventListener("load", (event) => {
    document.getElementById("authentication-form").addEventListener("submit", async function (event) {
        event.preventDefault();

        const form = document.getElementById("authentication-form");
        const formData = new FormData(form);

        const result = await login(formData.get("email"), formData.get("password"));

        if (result.type && result.type.status >= 400) {
            const errorMessage = document.getElementById("error-message");
            errorMessage.innerHTML = result.description;
        }

        if (result.type.status === 201) {
            window.location.href = result.contents.url;
        }
    });

    // TODO: need to be removed / commented at the end of dev
    document.querySelector('#dev-admin').addEventListener('click', async () => {
        const result = await login('tea@gmail.com', '546dFZk8skjf!')

        if (result?.type.status === 201) {
            window.location.href = result.contents.url;
        }
    })

    document.querySelector('#dev-candidate').addEventListener('click', async () => {
        const result = await login('elHajj@gmail.com', 'L0iNorma|SY02')

        if (result?.type.status === 201) {
            window.location.href = result.contents.url;
        }
    })

    document.querySelector('#dev-recruiter').addEventListener('click', async () => {
        const result = await login('lounis@gmail.com', 'APINodeJS|SR10')

        if (result?.type.status === 201) {
            window.location.href = result.contents.url;
        }
    })
});