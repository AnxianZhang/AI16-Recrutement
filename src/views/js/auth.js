document.getElementById("authentication-form").addEventListener("submit", async function (event) {
    event.preventDefault();

    const inputData = {
        "email": "tea@gmail.com",
        "password": "546dFZk8skjf!"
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