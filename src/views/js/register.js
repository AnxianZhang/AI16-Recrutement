window.addEventListener("load", (event) => {
    document.getElementById("authentication-form").addEventListener("submit", async function (event) {
        event.preventDefault();

        const form = document.getElementById("authentication-form");
        const formData = new FormData(form);
    
        const inputData = Object.fromEntries(formData.entries());
    
        const response = await fetch("/api/auth/register/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(inputData),
        });
    
        const result = await response.json();
        console.log(result);
        document.getElementById("response").innerText = result.message || "Réponse reçue !";
    });
})
