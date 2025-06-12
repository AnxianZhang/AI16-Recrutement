import {ApiCall} from "./api-call.js";

document.addEventListener("click", async (event) => {
    const openModalBtn = event.target.closest("[data-open-modal='create-application']");
    const cancelBtn = event.target.closest(".btn-cancel");

    if (openModalBtn) {
        await openApplicationModal(openModalBtn);
    }

    if (cancelBtn) {
        closeModal(cancelBtn);
    }
});

const openApplicationModal = async (openModalBtn) => {
    const modalContainer = document.getElementById("job-application-modal");
    if (!openModalBtn || !modalContainer) return;

    const offerId = openModalBtn.dataset.cardId;
    try {
        modalContainer.innerHTML = await fetchModalContent(offerId);
        modalContainer.style.display = "flex";

        setupApplicationFormSubmission(offerId);
    } catch (error) {
        console.error("Erreur lors du chargement des documents requis :", error);
    }
};

const closeModal = (cancelBtn) => {
    const modal = cancelBtn.closest(".application-modal-overlay");
    if (modal) {
        modal.style.display = "none";
    }
};

const fetchModalContent = async (offerId) => {
    const response = await ApiCall.get(`/api/card/offer/details/${offerId}/documents`);
    if (!response.ok) throw new Error("Erreur réseau");
    return await response.text();
};

const setupApplicationFormSubmission = (offerId) => {
    const form = document.getElementById('create-application-form');
    if (!form) return;

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        const formData = new FormData(form);
        const errorMessage = document.getElementById("error-message-application-modal");
        errorMessage.textContent = '';

        try {
            const response = await ApiCall.post(`/api/jobApplication/${offerId}`, formData, null);
            const result = await response.json();

            if (result.type && result.type.status >= 400) {
                errorMessage.textContent = result.description;
            } else {
                alert(result.description);
                errorMessage.textContent = '';
                window.location.reload();
            }
        } catch (error) {
            console.log(error);
            errorMessage.textContent = "Erreur réseau ou serveur";
            errorMessage.style.color = "red";
        }
    });

};
