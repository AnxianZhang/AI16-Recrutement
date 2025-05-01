document.addEventListener('DOMContentLoaded', () => {
    document.querySelector("header #notification-button")?.addEventListener('click', () => {
        document.querySelector("header #notification-container").classList.toggle('show')
    })
})
