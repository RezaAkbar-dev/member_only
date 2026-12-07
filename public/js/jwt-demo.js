const loginForm = document.querySelector('#loginForm');
const loginResult = document.querySelector("#loginResult");

let accessToken = null;

loginForm.addEventListener("submit", async(event)=>{
    // Mencegah form melakukan submit secara default.
    event.preventDefault();

    const email = document.querySelector("#email").value;
    const password = document.querySelector("#password").value;

    try {
        const response = await fetch("/api/v1/auth/login",{
            method:"POST",
            headers:{
                "Content-Type": "application/json",
            },
            body:JSON.stringify({
                email,
                password
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            loginResult.textContent =
                data.error || "Login failed.";

            return;
        }

        accessToken = data.accessToken;

        loginResult.textContent =
            `Welcome, ${data.user.first_name}!`;

        console.log("Login successful.");
        console.log("User:", data.user);
    } catch (error) {
        console.error("Login error:", error);

        loginResult.textContent =
            "Unable to connect to the server.";
    }
})