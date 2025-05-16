document.addEventListener("DOMContentLoaded", () => {
    const modal = document.getElementById("create-application-modal");
    console.log(document.querySelectorAll("[data-open-modal='create-application']"));

    document.querySelectorAll("[data-open-modal='create-application']").forEach(btn =>
        btn.addEventListener("click", () => showModal(true))
    );

    const showModal = (show = true) => {
        modal.style.display = show ? "flex" : "none";
    }
});