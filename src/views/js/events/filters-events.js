document.querySelectorAll(".open-close-filter").forEach(openCloseObject => {
    openCloseObject.addEventListener('click', () => {
        document.querySelector(".filters").classList.toggle('show')
    })
}) 