import { ApiCall } from "./api-call.js";

export const downloadJobApplication = async (id) => {
    try {
        console.log('test');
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
};
