import {ApiCall} from "./events/api-call.js";

document.addEventListener('DOMContentLoaded', async () => {
    if (window.location.pathname === '/' || window.location.pathname === '/registration') {
        const response = await ApiCall.get('/defaultRedirection');
        const result = await response.json();

        if (result.contents.url && window.location.pathname !== result.contents.url) {
            window.location.href = result.contents.url;
        }
    }
    console.log('dd');
});
