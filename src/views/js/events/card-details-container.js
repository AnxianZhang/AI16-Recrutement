import { ApiCall } from "./api-call.js";

export const downloadJobApplication = async (id) => {
    try {
        const response = await ApiCall.get(`/api/jobApplication/${id}/download`, null);

        if (!response.ok) {
            const text = await response.text();
            throw new Error(`Erreur serveur: ${response.status}\n${text}`);
        }

        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = `job_application_${id}.zip`;
        a.click();
        window.URL.revokeObjectURL(url);
    } catch (error) {
        console.error('Erreur lors du téléchargement du ZIP :', error);
    }
}

export const deleteJobApplication = async (idOffer) => {
    try {
        const response = await ApiCall.delete(`/api/card/offer/details/${idOffer}/application`);

        if (!response.ok) {
            const text = await response.text();
            new Error(`Erreur serveur: ${response.status}\n${text}`);
        }

        window.location.reload()
    } catch (error) {
        console.error('Erreur lors de la suppression de la candidature :', error);
    }
};
