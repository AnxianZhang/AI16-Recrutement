import {addEventToAddDocumentButton, initOfferConstant} from "./organization-offer-events.js";
import {ApiCall} from "./api-call";

document.addEventListener("DOMContentLoaded", async () => {
    await initOfferConstant()
    addEventToAddDocumentButton(
        document.querySelector("#add-new-offer-container #create-documents-list > aside"),
        document.querySelector("#add-new-offer-container #create-documents-list #create-add-doc-btn")
    )

    document.querySelector("#add-new-offer-container > footer > button[type='submit']").addEventListener('click', async e => {
        e.preventDefault();

        const form = document.querySelector("#add-new-offer-container");
        const formData = new FormData(form);

        const documentsName = ["document1", "document2", "document3"]
        const documents = documentsName.map(name => formData.get(name)).filter(Boolean);
        documentsName.map(name => formData.delete(name))

        const data = Object.fromEntries(formData.entries());
        data.documents = documents;

        const response = await ApiCall.post('/api/organization/jobDescription', data)

        const result = await response.json();

        if (response.status > 400) {
            alert(`Données fournis incorect ${JSON.stringify(result)}`);
            return;
        }

        location.reload();
    });
})