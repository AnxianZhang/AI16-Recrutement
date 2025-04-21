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

    let data = [...e.target.querySelectorAll('.filters-form input:checked')].reduce((result, input) => {
        const name = input.name;
        const type = input.type;

        if (!result[name])
            result[name] = { name, type, entities: [] };

        result[name].entities.push(input.id);
        return result;
    }, {});

    data.page = 1;
    data.limit = 5;

    const result = await fetch(`/api/offers`, {
        method: 'POST',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    });
    document.querySelector('#organization-offers-container').innerHTML = await result.text();
})