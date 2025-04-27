export function getAllEnabeledFilterParamsData() {
    return [...document.querySelectorAll('.filters-form input:checked')].reduce((result, input) => {
        const name = input.name;
        const type = input.type;

        if (!result[name])
            result[name] = { name, type, entities: [] };

        result[name].entities.push(input.id);
        return result;
    }, {});
} 