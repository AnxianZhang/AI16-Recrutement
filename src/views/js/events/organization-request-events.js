import { ApiCall } from "./api-call.js";

document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("organization-modal");
    const organizationForm = document.getElementById('organization-form');
    const closeBtn = modal.querySelector(".modal-close");
    const cancelBtn = modal.querySelector(".btn-cancel");
    const form = document.getElementById("organization-form");

    const radioJoin = form.querySelector('input[value="join"]');
    const radioCreate = form.querySelector('input[value="create"]');

    const title = document.getElementById("modal-title");
    const joinSection = document.getElementById("join-section");
    const createSection = document.getElementById("create-section");

    // Optional: Trigger modal externally
    document.querySelectorAll("[data-open-modal='organization']").forEach(btn =>
        btn.addEventListener("click", () => {
            resetModalForm();
            showModal(true)
        })
    );

    const showModal = (show = true) => {
        modal.style.display = show ? "flex" : "none";
    }

    const updateFormView = () => {
        if (radioCreate.checked) {
            title.textContent = "Ajouter une organisation";
            createSection.style.display = "block";
            joinSection.style.display = "none";
        } else {
            title.textContent = "Rejoindre une organisation";
            createSection.style.display = "none";
            joinSection.style.display = "block";
        }
    }

    const resetModalForm = () => {
        organizationForm.reset();

        const errorMessage = modal.querySelector('#error-message');
        if (errorMessage) errorMessage.innerHTML = "";

        updateFormView();
    }

    const submitOrganizationRequestForm = async (e) => {
        e.preventDefault();
        const selectedRadio = modal.querySelector('input[name="organization-action"]:checked');
        const formData = new FormData(organizationForm);
        const errorMessage = modal.querySelector('#error-message');
        let response = null;

        if (selectedRadio.value === 'join') {
            const select = organizationForm.querySelector('select[name="organization-select"]');
            const selectedOption = select.options[select.selectedIndex];
            const siren = selectedOption.dataset.organizationSiren;

            response = await ApiCall.post("/api/joinOrganizationRequest/", { siren });
        } else if (selectedRadio.value === 'create') {
            const body = {
                siren: formData.get("Siren"),
                name: formData.get("Name"),
                headquarters: formData.get("Address"),
                typeOrganization: formData.get("Type"),
            };

            const areFieldsFilled = Object.values(body).every(value => value && value.trim() !== "");
            if (!areFieldsFilled) {
                errorMessage.innerHTML = "Tous les champs doivent être remplis.";
                return;
            }

            response = await ApiCall.post("/api/organizationRequest/", body);
        }

        if (response.status === 201) {
            alert("Votre demande a été enregistrée, un email vous sera envoyé une fois validée.");
            window.location.reload();
        } else {
            const result = await response.json();
            errorMessage.innerHTML = result.description;
        }
    }

    closeBtn.addEventListener("click", () => showModal(false));
    cancelBtn.addEventListener("click", () => showModal(false));
    radioJoin.addEventListener("change", updateFormView);
    radioCreate.addEventListener("change", updateFormView);
    organizationForm.addEventListener('submit', submitOrganizationRequestForm);

    updateFormView();
});