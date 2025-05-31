import {ApiCall} from "./api-call.js";

document.addEventListener('DOMContentLoaded', () => {
    document.querySelector("header #notification-button")?.addEventListener('click', () => {
        document.querySelector("header #notification-container").classList.toggle('show')
    })

    document.querySelector('header nav aside > button#logout-btn').addEventListener('click', async () => {
        const response = await ApiCall.delete('api/auth/logout');
        const result = await response.json();

        if (result.type || result.type.status >= 200)
            window.location.href = result.contents.url;
    })

    document.querySelectorAll('header nav aside > button#add-organization-offer, form#add-new-offer-container button.open-close-create-offer').forEach(btn => {
        btn.addEventListener('click', async () => {
            document.querySelector('form#add-new-offer-container').classList.toggle('show');
        })
    })
})