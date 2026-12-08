const loginForm = document.querySelector('#loginForm');
const loginResult = document.querySelector("#loginResult");
const getMeButton = document.querySelector("#getMeButton");
const profileResult = document.querySelector("#profileResult");
const logoutButton = document.querySelector("#logoutButton");
const logoutResult = document.querySelector("#logoutResult")

let accessToken = null;

loginForm.addEventListener("submit", async(event)=>{
    // Mencegah form melakukan submit secara default.
    event.preventDefault();

    const email = document.querySelector("#email").value;
    const password = document.querySelector("#password").value;

    try {
        const response = await fetch("/api/v1/auth/login",{
            method:"POST",
            credentials: "same-origin",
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

getMeButton.addEventListener("click", async () => {
    if(!accessToken){
        profileResult.textContent = "Please login first.";

        return;
    }

    try {
        const response = await fetchWithAuth("/api/v1/auth/me", {
            method: "GET",
        });

        const data = await response.json();

        if(!response.ok){
             profileResult.textContent =
                data.error || "Failed to get profile.";

            return;
        }

        profileResult.textContent =
            JSON.stringify(data.data, null, 2);

    } catch (error) {
        console.error("Profile error:", error);

        profileResult.textContent =
            "Unable to connect to the server.";
    }
});

async function refreshAccessToken(){
    try {
        const response = await fetch("/api/v1/auth/refresh",{
            method:"POST",
            credentials: "same-origin",
        })

        const data = await response.json();

        if(!response.ok){
            console.error("Refresh failed:", data.error);
            return false;
        }

        accessToken = data.accessToken;

        console.log("Access token successfully refreshed.");

        return true;
    } catch (error) {
        console.error("Refresh error:", error);
        return false;
    }
}

async function fetchWithAuth(url, options = {}) {
    const response = await fetch(url, {
        ...options,
        headers:{
            ...options.headers,
            Authorization:`Bearer ${accessToken}`,
        },
        credentials:"same-origin",
    })

    if(response.status !== 401){
        return response;
    }

    const refreshed = await refreshAccessToken();

    if (!refreshed){
        accessToken = null;

        console.log("Session expired. Please login again.");

        return response;
    }

    return fetch(url, {
         ...options,
        headers: {
            ...options.headers,
            Authorization: `Bearer ${accessToken}`,
        },
        credentials: "same-origin",
    });
}

logoutButton.addEventListener("click",  async () => {
    try {
        const response = await fetch("/api/v1/auth/logout",{
            method:"POST",
            credentials: "same-origin",
        })

        const data = await response.json();

        if(!response.ok){
            logoutResult.textContent =
                data.error || "Logout failed.";

            return;
        }

        accessToken = null;

        profileResult.textContent = "";

        logoutResult.textContent = data.message;

        console.log("Logout successful.");
    } catch (error) {
        console.error("Logout error:", error);

        loginResult.textContent =  "Unable to connect to the server.";
    }
})