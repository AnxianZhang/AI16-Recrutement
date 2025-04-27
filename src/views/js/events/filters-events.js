import { getAllEnabeledFilterParamsData } from "../helpers/filter/filter-data.js"

document.querySelectorAll('.open-close-filter').forEach(openCloseObject => {
    openCloseObject.addEventListener('click', () => {
        document.querySelector(".filters-form").classList.toggle('show')
    })
})

document.querySelector('.filters-form > footer > button.btn-reset').addEventListener('click', () => {
    document.querySelectorAll('.filters-form > div input').forEach(input => {
        input.checked = false;
    })
})

document.querySelector('form.filters-form').addEventListener('submit', async e => {
    e.preventDefault();

    let data = getAllEnabeledFilterParamsData();

    const result = await fetch(`/api/offers`, {
        method: 'POST',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    });
    document.querySelector('#organization-offers-container').outerHTML = await result.text();
})