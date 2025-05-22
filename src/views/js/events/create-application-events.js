import { ApiCall } from "./api-call.js";

document.addEventListener("click", async (event) => {
    const openModalBtn = event.target.closest("[data-open-modal='create-application']");
    const cancelBtn = event.target.closest(".btn-cancel");

    if (openModalBtn) {
        await openApplicationModal(openModalBtn);
    }

    if (cancelBtn) {
        closeModal(cancelBtn);
    }

    document.addEventListener('DOMContentLoaded', () => {
        const form = document.getElementById('create-application-form');

        form?.addEventListener('submit', async (event) => {
            event.preventDefault();

            const formData = new FormData(form);
            for (const [key, value] of formData.entries()) {
                console.log(`Fichier pour ${key} :`, value);
            }

            try {
                await ApiCall.post('/api/applications', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
                console.log("Formulaire soumis avec succès");
            } catch (error) {
                console.error("Erreur lors de l'envoi :", error);
            }
        });
    });

});

const openApplicationModal = async (openModalBtn) => {
    const modalContainer = document.getElementById("job-application-modal");
    if (!openModalBtn || !modalContainer) return;

    const offerId = openModalBtn.dataset.cardId;
    try {
        const html = await fetchModalContent(offerId);
        modalContainer.innerHTML = html;
        modalContainer.style.display = "flex";
    } catch (error) {
        console.error("Erreur lors du chargement des documents requis :", error);
    }
}

const closeModal = (cancelBtn) => {
    const modal = cancelBtn.closest(".application-modal-overlay");
    if (modal) {
        modal.style.display = "none";
    }
}

const fetchModalContent = async (offerId) => {
    const response = await ApiCall.get(`/api/card/offer/details/${offerId}/documents`);
    if (!response.ok) throw new Error("Erreur réseau");
    return await response.text();
}
