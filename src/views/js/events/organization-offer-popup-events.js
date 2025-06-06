import {addEventToAddDocumentButton, initOfferConstant} from "./organization-offer-events.js";
import {ApiCall} from "./api-call.js";

document.addEventListener("DOMContentLoaded", async () => {
    await initOfferConstant()
    addEventToAddDocumentButton(
        document.querySelector("#add-new-offer-container #create-documents-list > aside"),
        document.querySelector("#add-new-offer-container #create-documents-list #create-add-doc-btn")
    )


    document.querySelector("#add-new-offer-container > footer > button[type='submit']").addEventListener('click', async e => {
        e.preventDefault();
        const selectedAction = document.querySelector("input[name='createOrganizationAction']:checked")?.value;
        const offerContainer = document.querySelector("form#add-new-offer-container");
        const formData = new FormData(offerContainer);
        const data = Object.fromEntries([...formData.entries()].filter(([, value]) => value));
        let response = {}

        if (selectedAction === "addJob") {
            const documentsName = ["document1", "document2", "document3"]
            const documents = documentsName.map(name => formData.get(name)).filter(Boolean);
            documentsName.map(name => delete data[name])
            data.documents = documents;

            response = await ApiCall.post('/api/organization/jobDescription', data)
        } else if (selectedAction === "addOffer") {
            response = await ApiCall.post('/api/organization/offer', data)
        }

        const result = await response.json();

        if (response.status > 400) {
            alert(`Données fournis incorect ${JSON.stringify(result)}`);
            return;
        }

        location.reload();
    });

    document.querySelectorAll("input[name='createOrganizationAction']").forEach(radio => {
        radio.addEventListener('change', () => {
            const title = document.querySelector("form#add-new-offer-container > header h5")
            const offerContainer = document.querySelector("form#add-new-offer-container");
            const jobSection = offerContainer.querySelector("#add-job");
            const offerSection = offerContainer.querySelector("#add-offer");

            if (radio.value === "addJob" && radio.checked) {
                jobSection?.classList.remove("d-none");
                offerSection?.classList.add("d-none");
                offerContainer.style.height = '45em';
                title.textContent = "Ajouter une fiche de poste"
            } else {
                offerSection?.classList.remove("d-none");
                jobSection?.classList.add("d-none");
                offerContainer.style.height = '40em';
                title.textContent = "Ajouter une offre"
            }
        });
    });
})