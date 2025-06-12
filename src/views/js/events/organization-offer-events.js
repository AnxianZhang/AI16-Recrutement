import { ApiCall } from "./api-call.js";

let employmentStatus = [];
let documents = [];
let periods = [];
let currency = [];
let status = [];

export const initOfferConstant = async () => {
    const response = await ApiCall.get('/api/organization/offer/constants')
    const selectConstants = await response.json()

    employmentStatus = selectConstants.contents.employmentStatus
    documents = selectConstants.contents.documents
    periods = selectConstants.contents.periods
    currency = selectConstants.contents.currency
    status = selectConstants.contents.status
}

/**
 * Retrieves all the necessary domObjects elements related to the job offer details.
 */
const getOfferDomDataObjects = () => ({
    jobName: document.querySelector("#card-details-container #organization-offer-title"),
    jobType: document.querySelector("#card-details-container #organization-offer-type"),
    employmentStatus: document.querySelector("#card-details-container #organization-offer-status"),
    description: document.querySelector("#card-details-container #job-description"),
    missions: document.querySelector("#card-details-container #missions"),
    documentsList: document.querySelector("#card-details-container #documents-list"),
    workSchedule: document.querySelector("#card-details-container #work-schedule"),
    salaryRange: document.querySelector("#card-details-container #offer-salaryRange"),
    salaryUnit: document.querySelector("#card-details-container #offer-salaryUnit"),
    salaryPerPeriod: document.querySelector("#card-details-container #offer-salaryPerPeriod"),
    offerStatus: document.querySelector("#card-details-container #offer-status"),
    offerValidityDate: document.querySelector("#offer-validity-date"),
    additionalInfo: document.querySelector("#card-details-container #additional-info"),
});

/**
 * Creates a <select> element with given options.
 */
const createSelect = (id, options, selectedValue = "", className = "form-select my-2 d-inline w-auto") => {
    const select = document.createElement("select");
    select.id = id;
    select.name = id;
    select.className = className;

    options.forEach(opt => {
        const option = document.createElement("option");
        option.value = opt;
        option.textContent = opt;
        if (opt.toLowerCase() === selectedValue.toLowerCase()) option.selected = true;
        select.appendChild(option);
    });

    return select;
};

/**
 * Replaces a domObjects element with an <input> or <textarea> element.
 */
const replaceElementWithInput = (element, tagName, attributes = {}) => {
    const input = document.createElement(tagName);
    Object.entries(attributes).forEach(([key, val]) => input.setAttribute(key, val));
    input.value = element.textContent.trim();
    element.replaceWith(input);
    return input;
};

/**
 * Replaces a domObjects element with a <select> element populated with options.
 */
const replaceElementWithSelect = (element, id, options, selectedValue, className) => {
    const select = createSelect(id, options, selectedValue, className);
    element.replaceWith(select);
    return select;
};

/**
 * added select element to an li
 */
export const createOneLiDocumentContent = (container, content) => {
    const liElem = document.createElement("li");
    liElem.className = "d-flex align-items-center gap-2 my-2";
    const usedNames = Array.from(container.querySelectorAll("select")).map(select => select.name);

    let index = 1;
    while (usedNames.includes(`document${index}`)) index++;

    const name = `document${index}`;
    const select = createSelect(name, documents, content, "form-select my-2");

    liElem.appendChild(select);
    liElem.appendChild(createDocumentDeleteButton(liElem));
    container.insertBefore(liElem, container.firstChild);
}

/**
 * Creates a list of selects for the allowed documents.
 */
export const createDocumentsSelectList = (docElements, container) => {
    container.innerHTML = "";
    docElements.forEach(li => createOneLiDocumentContent(container, li.textContent.trim()));
};

export const createDocumentDeleteButton = (liElem) => {
    const deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = '<i class="bi bi-trash"></i>'; // Bootstrap icon (requires Bootstrap Icons)
    deleteBtn.className = "btn btn-remove btn-sm";
    deleteBtn.type = "button";

    deleteBtn.addEventListener("click", () => {
        liElem.remove();
    });

    return deleteBtn;
}

/**
 * Allow recruiter to add 1 to 3 required document
 */
export const addEventToAddDocumentButton = (container, addBtn) => {
    addBtn.addEventListener("click", () => {
        const selectedValues = [...container.querySelectorAll("select")].map(s => s.value.toLowerCase());
        const remainingOptions = documents.filter(doc => !selectedValues.includes(doc.toLowerCase()));

        if (remainingOptions.length === 0) {
            alert("Vous avez déjà atteint la limite des documents à demander");
            return;
        }

        createOneLiDocumentContent(container, remainingOptions[0]);
    });
}

/**
 * Adds an "Add Document" button that allows dynamically adding document selects.
 * Ensures only one such button exists.
 */
export const addAddDocumentButton = (container) => {
    if (document.querySelector("#add-doc-btn")) return;

    const addBtn = document.createElement("button");
    addBtn.textContent = "Ajouter un document";
    addBtn.className = "btn btn-other mt-2";
    addBtn.type = "button";
    addBtn.id = "add-doc-btn";

    addEventToAddDocumentButton(container, addBtn)

    container.appendChild(addBtn);
};


const updateOffer = async () => {
    await initOfferConstant();

    const updateButton = document.querySelector("#card-details-container #update-offer");
    const isEditing = document.querySelector("#job-description") instanceof HTMLTextAreaElement;

    if (isEditing) return;

    const domObjects = getOfferDomDataObjects();

    replaceElementWithInput(domObjects.jobName, "input", {
        type: "text",
        id: "organization-offer-title",
        class: "form-control fw-bold my-2"
    });
    replaceElementWithInput(domObjects.jobType, "input", {
        type: "text",
        id: "organization-offer-type",
        class: "form-control fw-bold my-2"
    });
    replaceElementWithInput(domObjects.workSchedule, "input", {
        type: "text",
        id: "work-schedule",
        class: "form-control d-inline w-auto my-2"
    });
    replaceElementWithInput(domObjects.additionalInfo, "input", { id: "additional-info", class: "form-control mb-2" })
    replaceElementWithInput(domObjects.description, "textarea", { id: "job-description", class: "form-control mb-2" });
    replaceElementWithInput(domObjects.missions, "textarea", { id: "missions", class: "form-control mb-2" });
    replaceElementWithInput(domObjects.salaryRange, "input", {
        type: "text",
        id: "offer-salaryRange",
        class: "form-control d-inline w-auto my-2"
    });

    replaceElementWithSelect(domObjects.salaryUnit, "offer-salaryUnit", currency, domObjects.salaryUnit.textContent.trim());
    replaceElementWithSelect(domObjects.salaryPerPeriod, "offer-salaryPerPeriod", periods, domObjects.salaryPerPeriod.textContent.trim());

    const currentEmploymentStatus = domObjects.employmentStatus.textContent.replace(/[()]/g, '').trim();
    replaceElementWithSelect(domObjects.employmentStatus, "organization-offer-status", employmentStatus, currentEmploymentStatus);

    const currentOfferStatus = domObjects.offerStatus.textContent.trim();
    replaceElementWithSelect(domObjects.offerStatus, "offer-status", status, currentOfferStatus);

    const docItems = [...domObjects.documentsList.children];
    createDocumentsSelectList(docItems, domObjects.documentsList);
    addAddDocumentButton(domObjects.documentsList);

    const dateElem = domObjects.offerValidityDate;
    if (dateElem) {
        const regexDate = /(\d{2}-\d{2}-\d{4})/;
        const match = dateElem.textContent.match(regexDate);
        let dateValue = "";

        if (match) {
            const [day, month, year] = match[1].split("-");
            dateValue = `${year}-${month}-${day}`;
        }

        const inputDate = replaceElementWithInput(dateElem, "input", {
            type: "date",
            id: "offer-validity-date-input",
            class: "form-control my-2 d-inline w-auto"
        });

        inputDate.value = dateValue;
    }


    updateButton.textContent = "Mettre à jour";
};

const saveOffer = async (cardId) => {
    const domObjects = getOfferDomDataObjects();

    const dateInput = document.querySelector("#offer-validity-date-input");
    let validDateStr = "";

    if (dateInput && dateInput.value) {
        const [year, month, day] = dateInput.value.split("-");
        validDateStr = `${day}-${month}-${year}`;
    }

    const data = {
        jobType: domObjects.jobType.value.trim(),
        jobName: domObjects.jobName.value.trim(),
        employmentStatus: domObjects.employmentStatus.value.trim(),
        description: domObjects.description.value.trim(),
        missions: domObjects.missions.value.trim(),
        workSchedule: domObjects.workSchedule.value.trim(),
        salaryRange: domObjects.salaryRange.value.trim(),
        salaryUnit: domObjects.salaryUnit.value.trim(),
        salaryPerPeriod: domObjects.salaryPerPeriod.value.trim(),
        offerStatus: domObjects.offerStatus.value.trim(),
        documents: [...domObjects.documentsList.querySelectorAll("select")].map(s => s.value),
        validDate: validDateStr,
        cardId,
        additionalInfo: domObjects.additionalInfo.value.trim(),
    };

    const response = await ApiCall.put('/api/organization/offer', data);
    const result = await response.json()

    if (response.status > 400) {
        alert(`Données fournis incorect ${JSON.stringify(result)}`);
        return;
    }

    location.reload();
};

export const deleteOffer = async (cardId) => {
    const response = await ApiCall.delete(`/api/organization/offer/${cardId}`);
    const result = await response.json()

    if (response.status > 400) {
        alert(`Données fournis incorect ${JSON.stringify(result)}`);
        return;
    }

    location.reload();
}

export const updateOfferEvents = async (cardId) => {
    const updateButton = document.querySelector("#card-details-container #update-offer");
    if (updateButton.textContent.trim() === "Modifier la fiche de poste") {
        await updateOffer();
        updateButton.textContent = "Mettre à jour";
    } else await saveOffer(cardId)
}

export const showApplications = async (cardId) => {
    document.querySelector("#update-offer").style.visibility = "hidden";
    document.querySelector("#delete-offer").style.visibility = "hidden";
    document.querySelector("#see-offer-application").style.visibility = "hidden";

    const footer = document.querySelector("#offer-details");

    // On récupère les candidatures et on injecte le HTML
    const response = await ApiCall.get(`/api/organization/offer/${cardId}/applications`);
    footer.innerHTML = await response.text();

    const elements = document.querySelectorAll('.download-candidate-application');
    elements.forEach(element => {
        element.addEventListener('click', async (event) => {
            try {
                const idPerson = element.getAttribute('data-card-id');
                const downloadResponse = await ApiCall.get(`/api/jobApplication/${cardId}/${idPerson}/download`, null);

                if (!downloadResponse.ok) {
                    const text = await downloadResponse.text();
                    throw new Error(`Erreur serveur: ${downloadResponse.status}\n${text}`);
                }

                const blob = await downloadResponse.blob();
                const url = window.URL.createObjectURL(blob);

                const a = document.createElement('a');
                a.href = url;
                a.download = `job_application_${idPerson}.zip`;
                a.click();
                window.URL.revokeObjectURL(url);
            } catch (error) {
                console.error('Erreur lors du téléchargement du ZIP :', error);
            }
        });
    });
}
