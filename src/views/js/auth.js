window.addEventListener("load", (event) => {
    document.getElementById("authentication-form").addEventListener("submit", async function (event) {
        event.preventDefault();

        const form = document.getElementById("authentication-form");
        const formData = new FormData(form);
    
        const inputData = {
            "email": formData.get("email"),
            "password": formData.get("password"),
        }
    
        const response = await fetch("/api/auth/login/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(inputData),
        });
    
        const result = await response.json();
        console.log(result);
        document.getElementById("response").innerText = result.message || "Réponse reçue !";
    });
})
