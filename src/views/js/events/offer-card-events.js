document.addEventListener('click', async function (event) {
    const jobCard = event.target.closest('.job-card');
    if (!jobCard) return;

    const jobId = jobCard.dataset.jobId;
    try {
        const response = await fetch(`/api/offers/details/${jobId}`, {
            method: 'GET',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
        });
        document.querySelector('#job-offer-container').innerHTML = await response.text();
    } catch (error) {
        console.error('Erreur pour charger les détails :', error);
    }
});
