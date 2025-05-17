document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("organization-modal");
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
        btn.addEventListener("click", () => showModal(true))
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

    closeBtn.addEventListener("click", () => showModal(false));
    cancelBtn.addEventListener("click", () => showModal(false));
    radioJoin.addEventListener("change", updateFormView);
    radioCreate.addEventListener("change", updateFormView);

    // TODO: API call to organization request

    updateFormView();
});
