import { deleteAccount, setAccountAdmin, changeToInputs, toggleUser } from './admin-card-details-container.js';
import { ApiCall } from "./api-call.js";
import { deleteJobApplication, downloadJobApplication } from './card-details-container.js';
import { deleteOffer, showApplications, updateOfferEvents } from "./organization-offer-events.js";
import { addEventToJoinOrganizationButtons } from "./manage-join-organization-request.js";

const pageTitleToApiUrl = new Map([
    ['Postuler à une offre', '/api/card/offer'],
    ['Mes candidatures', '/api/jobApplication'],
    ['Gérer les utilisateurs', '/api/user'],
    ['Gérer les organisation', 'TO_BE_SPECIFY'],
    ['Gérer les offres', '/api/organization/offers'],
    ['Requêtes d\'adhésion', '/api/manageOrganizationRequest/requests'],
])

const clearCurrentCardDetails = () => {
    document.querySelector('#content-detail-container').innerHTML = '';
}

const getAllEnableFilterParamsDataWithSearchInput = () => {
    const data = [...document.querySelectorAll('.filters-form input:checked')].reduce((result, input) => {
        const name = input.name;
        const type = input.type;

        if (!result[name])
            result[name] = {name, type, entities: []};

        result[name].entities.push(input.id);
        return result;
    }, {});

    const searchInput = document.querySelector('section#search-container input[name=searchPattern]');

    if (searchInput) data.searchPattern = searchInput.value.trim();

    return data;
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

            const data = getAllEnableFilterParamsDataWithSearchInput();
            data.page = currentPageNumber;

            await loadCards(data);
        });
    })

    // ========== Manage organization joining requests ==========
    addEventToJoinOrganizationButtons();
}

const loadCards = async (data) => {
    let apiToCall;
    if (pageTitleToApiUrl.has(document.title))
        apiToCall = pageTitleToApiUrl.get(document.title);

    const urlParams = new URLSearchParams({
        filters: JSON.stringify({filters: data})
    }).toString();

    const result = await ApiCall.get(`${apiToCall}?${urlParams}`);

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
        await loadCards(getAllEnableFilterParamsDataWithSearchInput());
    })

    document.querySelector('section#search-container button#search-btn').addEventListener('click', async () => {
        await loadCards(getAllEnableFilterParamsDataWithSearchInput())
    })

    document.querySelector('section#search-container input[name=searchPattern]').addEventListener('keydown', async (event) => {
        if (event.key === 'Enter') {
            await loadCards(getAllEnableFilterParamsDataWithSearchInput());
        }
    });

    // ===== Card details =====
    document.addEventListener('click', async function (event) {
        const card = event.target.closest('.app-card:not(.JOR) > aside');
        if (!card || !card.dataset.cardId) return;

        const cardId = card.dataset.cardId;
        const apiCall = card.dataset.apiClick.replace('__CARD_ID__', cardId);
        try {
            const response = await ApiCall.get(apiCall);
            document.querySelector('#content-detail-container').innerHTML = await response.text();

            // ========== manage organization offers ==========
            document.querySelector("#card-details-container #update-offer")?.addEventListener("click", () =>
                updateOfferEvents(cardId)
            )
            document.querySelector('#card-details-container #delete-offer')?.addEventListener('click', () => deleteOffer(cardId));

            // ========== job applications ==========
            document.querySelector('#download-job-application')?.addEventListener('click', () => downloadJobApplication(cardId));
            document.querySelector('#delete-job-application')?.addEventListener('click', () => deleteJobApplication(cardId));

            // ========== Manage users ==========
            document.querySelector('#btn-update-user')?.addEventListener('click', () => changeToInputs(cardId));
            document.querySelector('#btn-remove-user')?.addEventListener('click', () => deleteAccount(cardId));
            document.querySelector('#btn-set-admin-user')?.addEventListener('click', () => setAccountAdmin(cardId));
            document.querySelector('#see-offer-application')?.addEventListener('click', () => showApplications(cardId));
            document.querySelector('#btn-toggle-user')?.addEventListener('click', () => toggleUser(cardId))
        } catch (error) {
            console.error('Erreur pour charger les détails :', error);
        }
    });
})