export const login = async (email, password) => {
    const inputData = {
        email, password
    };

    const response = await fetch("/api/auth/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inputData),
    });

    
    return await response.json();
}

window.addEventListener("load", (event) => {
    document.getElementById("authentication-form").addEventListener("submit", async function (event) {
        event.preventDefault();

        const form = document.getElementById("authentication-form");
        const formData = new FormData(form);
        
        const result = await login(formData.get("email"), formData.get("password"));

        if(result.type !== undefined && result.type.status >= 400) {
            const errorMessage = document.getElementById("error-message");
            errorMessage.innerHTML = result.description;
        }

        if(result.contents) {
            sessionStorage.setItem('accessToken', result.contents.accessToken);
            // TODO: get api/user/data to get their role and redirect to admin / recruiter / candidate pages when developed
            window.location.href = '/candidate'; 
        }
    });
})