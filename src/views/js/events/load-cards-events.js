import {ApiCall} from "./api-call.js";
import {updateOffer, saveOffer} from "./organization-offer-events.js";

const pageTitleToApiUrl = new Map([
    ['Postuler à une offre', '/api/card/offer'],
    ['Mes candidatures', 'TO_BE_SPECIFY'],
    ['Gérer les utilisateurs', '/api/user'],
    ['Gérer les organisation', 'TO_BE_SPECIFY'],
    ['Gérer les offres', '/api/organization/offers'],
])

const clearCurrentCardDetails = () => {
    document.querySelector('#content-detail-container').innerHTML = '';
}

const getAllEnabledFilterParamsData = () => {
    return [...document.querySelectorAll('.filters-form input:checked')].reduce((result, input) => {
        const name = input.name;
        const type = input.type;

        if (!result[name]) result[name] = {name, type, entities: []};

        result[name].entities.push(input.id);
        return result;
    }, {});
}

const attachDynamicsEvents = () => {
    // ========== Pagination event ==========
    document.querySelectorAll('#pagination-nav > ul > li.page-item').forEach(item => {
        item.addEventListener('click', async () => {
            const activePage = document.querySelector('#pagination-nav li.page-item.active');
            let currentPageNumber = parseInt(activePage?.textContent || '1');

            if (item.id === 'prev-page') --currentPageNumber;
            else if (item.id === 'next-page') ++currentPageNumber;
            else currentPageNumber = parseInt(item.textContent);

            const data = getAllEnabledFilterParamsData();
            data.page = currentPageNumber;

            await loadCards(data);
        });
    })
}

const loadCards = async (data) => {
    let apiToCall;
    if (pageTitleToApiUrl.has(document.title)) apiToCall = pageTitleToApiUrl.get(document.title);

    const result = await ApiCall.post(apiToCall, data);

    document.querySelector('#cards-container').outerHTML = await result.text();
    attachDynamicsEvents();
    clearCurrentCardDetails();
}

document.addEventListener('DOMContentLoaded', () => {
    attachDynamicsEvents();

    // ===== Filters =====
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
        await loadCards(getAllEnabledFilterParamsData());
    })

    // ===== Card details =====
    document.addEventListener('click', async function (event) {
        const card = event.target.closest('.app-card > aside');
        if (!card || !card.dataset.cardId) return;

        const cardId = card.dataset.cardId;
        try {
            const response = await ApiCall.get(`/api/card/offer/details/${cardId}`)

            document.querySelector('#content-detail-container').innerHTML = await response.text();
            document.querySelector("#card-details-container #update-offer")?.addEventListener("click", () => {
                const updateButton = document.querySelector("#card-details-container #update-offer");
                if (updateButton.textContent.trim() === "Modifier la fiche de poste") {
                    updateOffer();
                    updateButton.textContent = "Mettre à jour";
                } else saveOffer(cardId)
            })
        } catch (error) {
            console.error('Erreur pour charger les détails :', error);
        }
    });
})
