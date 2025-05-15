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