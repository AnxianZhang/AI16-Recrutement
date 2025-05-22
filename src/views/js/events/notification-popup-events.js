import { ApiCall } from "./api-call.js";

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll(".notification-card .btn-add").forEach(button => {
        button.addEventListener('click', async () => {
            const card = button.closest('.notification-card');
            const requestId = card?.dataset.requestId;
            await respondOrganizationRequest(card, requestId, true);
        });
    });

    document.querySelectorAll(".notification-card .btn-remove").forEach(button => {
        button.addEventListener('click', async () => {
            const card = button.closest('.notification-card');
            const requestId = card?.dataset.requestId;
            await respondOrganizationRequest(card, requestId, false);
        });
    });
});

const respondOrganizationRequest = async (card, requestId, acceptRequest) => {
    try {
        acceptRequest ?
            await ApiCall.post(`/api/organizationRequest/${requestId}/accept`)
            : await ApiCall.post(`/api/organizationRequest/${requestId}/reject`);

        const footer = card.querySelector('.modal-footer');
        footer.innerHTML = '';

        const message = document.createElement('span');
        message.classList.add('fst-italic');
        message.textContent = acceptRequest ? 'Demande acceptée' : 'Demande refusée';

        footer.appendChild(message);
    } catch (error) {
        console.error('Erreur lors de la réponse à la demande :', error);
    }
};
