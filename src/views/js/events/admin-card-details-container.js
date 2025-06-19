import { ApiCall } from "./api-call.js";

export const deleteAccount = async (id) => {
    try {
        const response = await ApiCall.delete(`/api/user/${id}`);

        if (!response.ok) {
            const text = await response.text();
            throw new Error(`Erreur serveur: ${response.status}\n${text}`);
        }

        window.location.reload();
    } catch (error) {
        console.error('Erreur lors de la suppression de l utilisateur :', error);
    }
};

export const setAccountAdmin = async (id) => {
    try {
        const response = await ApiCall.post(`/api/user/${id}/setAdmin`);

        if (!response.ok) {
            const text = await response.text();
            throw new Error(`Erreur serveur: ${response.status}\n${text}`);
        }

        window.location.reload();
    } catch (error) {
        console.error('Erreur lors de la mise à jour du compte en admin :', error);
    }
};

export const toggleUser = async (id) => {
    try {
        const response = await ApiCall.put(`/api/user/status/${id}`)

        if (!response.ok){
            const text = await response.text();
            throw new Error(`Erreur serveur: ${response.status}\n${text}`);
        }

        window.location.reload();
    } catch (e) {
        console.error('Pb pdt le changement de la l\'état');
    }
}

export const changeToInputs = (id) => {
    const fields = [
        { id: "user-manager-name", label: ["lastName", "firstName"], parse: (text) => text.split(", ") },
        { id: "user-manager-email", label: "email" },
        { id: "user-manager-phone", label: "phoneNumber", parse: (text) => text.replace("Téléphone: ", "") },
    ];

    const updateUserButton = document.getElementById("btn-update-user");
    const removeUserButton = document.getElementById("btn-remove-user");
    const setAdminButton = document.getElementById("btn-set-admin-user");

    const originalValues = {};
    let body = {};

    fields.forEach(field => {
        const element = document.getElementById(field.id);
        const value = field.parse ? field.parse(element.textContent) : element.textContent;

        originalValues[field.id] = element.innerHTML;

        if (Array.isArray(value)) {
            element.innerHTML = `
                <input type="text" id="input-${field.id}-1" value="${value[0]}" placeholder="Nom" style="margin-right: 5px;" class ="form-control fw-bold my-2">
                <input type="text" id="input-${field.id}-2" value="${value[1]}" placeholder="Prénom" class ="form-control fw-bold my-2">
            `;
        } else {
            if (element.tagName.toLowerCase() === "a") {
                const span = document.createElement("span");
                span.id = field.id;
                span.innerHTML = `<input type="text" id="input-${field.id}" value="${value}" class ="form-control fw-bold my-2">`;
                element.replaceWith(span);
            } else {
                element.innerHTML = `<input type="text" id="input-${field.id}" value="${value}" class ="form-control fw-bold my-2">`;
            }

        }
    });

    updateUserButton.style.display = "none";
    removeUserButton.style.display = "none";
    setAdminButton.style.display = "none";

    const btnContainer = document.querySelector(".d-flex.flex-column");
    const saveBtn = document.createElement("button");
    const cancelBtn = document.createElement("button");
    saveBtn.textContent = "Save";
    cancelBtn.textContent = "Cancel";
    saveBtn.className = "btn btn-update";
    cancelBtn.className = "btn btn-remove";

    btnContainer.appendChild(saveBtn);
    btnContainer.appendChild(cancelBtn);

    saveBtn.addEventListener("click", async () => {
        fields.forEach(field => {
            const element = document.getElementById(field.id);

            if (Array.isArray(field.label)) {
                const val1 = document.getElementById(`input-${field.id}-1`).value.trim();
                const val2 = document.getElementById(`input-${field.id}-2`).value.trim();
                element.innerHTML = `<strong>${val1}, ${val2}</strong>`;
                body[field.label[0]] = val1;
                body[field.label[1]] = val2;
            } else {
                const value = document.getElementById(`input-${field.id}`).value.trim();
                body[field.label] = value;
                let prefix = "";
                if (field.id === "user-manager-phone") prefix = "Téléphone: ";
                if (field.id === "user-manager-email") {
                    element.outerHTML = `<a href="mailto:${value}" id="${field.id}">${value}</a>`;
                } else {
                    element.textContent = prefix + value;
                }
            }
        });


        try {
            const response = await ApiCall.put(`/api/user/${id}`, body);
            if (!response.ok) {
                const text = await response.text();
                throw new Error(`Erreur serveur: ${response.status}\n${text}`);
            }
        } catch (error) {
            console.error("Erreur lors de la mise à jour de l'utilisateur :", error);
        }


        saveBtn.remove();
        cancelBtn.remove();
        updateUserButton.style.display = "";
        removeUserButton.style.display = "";
        setAdminButton.style.display = "";
    });

    cancelBtn.addEventListener("click", () => {
        fields.forEach(field => {
            document.getElementById(field.id).innerHTML = originalValues[field.id];
        });

        saveBtn.remove();
        cancelBtn.remove();
        updateUserButton.style.display = "";
        removeUserButton.style.display = "";
        setAdminButton.style.display = "";
    });
}