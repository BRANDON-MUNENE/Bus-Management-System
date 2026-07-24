const API_URL = "http://localhost:3000/api/routes";

const routeForm = document.getElementById("routeForm");
const routeIdInput = document.getElementById("route_id");
const routeCodeInput = document.getElementById("route_code");
const originInput = document.getElementById("origin");
const destinationInput = document.getElementById("destination");
const distanceInput = document.getElementById("distance");
const fareInput = document.getElementById("fare");
const statusInput = document.getElementById("status");

const routeTable = document.getElementById("routeTable");
const message = document.getElementById("message");
const submitButton = document.getElementById("submitButton");
const cancelButton = document.getElementById("cancelButton");

// Protect page
const token = localStorage.getItem("token");

if (!token) {
    window.location.href = "index.html";
}

// Load routes
async function loadRoutes() {
    try {
        const response = await fetch(API_URL);
        const routes = await response.json();

        if (!response.ok) {
            throw new Error(
                routes.message || "Failed to load routes."
            );
        }

        routeTable.innerHTML = "";

        if (routes.length === 0) {
            routeTable.innerHTML = `
                <tr>
                    <td colspan="8">No routes found.</td>
                </tr>
            `;

            return;
        }

        routes.forEach((route) => {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${route.route_id}</td>
                <td>${route.route_code}</td>
                <td>${route.origin}</td>
                <td>${route.destination}</td>
                <td>${route.distance} km</td>
                <td>KSh ${Number(route.fare).toFixed(2)}</td>
                <td>${route.status}</td>

                <td>
                    <button
                        type="button"
                        onclick="editRoute(${route.route_id})"
                    >
                        Edit
                    </button>

                    <button
                        type="button"
                        onclick="deleteRoute(${route.route_id})"
                    >
                        Delete
                    </button>
                </td>
            `;

            routeTable.appendChild(row);
        });
    } catch (error) {
        console.error("Load routes error:", error);

        routeTable.innerHTML = `
            <tr>
                <td colspan="8">${error.message}</td>
            </tr>
        `;
    }
}

// Add or update route
routeForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const routeId = routeIdInput.value;

    const routeData = {
        route_code: routeCodeInput.value.trim(),
        origin: originInput.value.trim(),
        destination: destinationInput.value.trim(),
        distance: Number(distanceInput.value),
        fare: Number(fareInput.value),
        status: statusInput.value
    };

    const isEditing = routeId !== "";

    const requestUrl = isEditing
        ? `${API_URL}/${routeId}`
        : API_URL;

    const requestMethod = isEditing
        ? "PUT"
        : "POST";

    try {
        const response = await fetch(requestUrl, {
            method: requestMethod,

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(routeData)
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "The operation failed."
            );
        }

        message.textContent = data.message;

        resetForm();
        await loadRoutes();
    } catch (error) {
        console.error("Save route error:", error);
        message.textContent = error.message;
    }
});

// Load selected route into form
async function editRoute(routeId) {
    try {
        const response = await fetch(`${API_URL}/${routeId}`);
        const route = await response.json();

        if (!response.ok) {
            throw new Error(
                route.message || "Failed to load route details."
            );
        }

        routeIdInput.value = route.route_id;
        routeCodeInput.value = route.route_code;
        originInput.value = route.origin;
        destinationInput.value = route.destination;
        distanceInput.value = route.distance;
        fareInput.value = route.fare;
        statusInput.value = route.status;

        submitButton.textContent = "Update Route";
        cancelButton.style.display = "inline-block";

        message.textContent = "Editing route.";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    } catch (error) {
        console.error("Edit route error:", error);
        message.textContent = error.message;
    }
}

// Delete route
async function deleteRoute(routeId) {
    const confirmed = confirm(
        "Are you sure you want to delete this route?"
    );

    if (!confirmed) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${routeId}`, {
            method: "DELETE"
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.message || "Failed to delete route."
            );
        }

        message.textContent = data.message;

        resetForm();
        await loadRoutes();
    } catch (error) {
        console.error("Delete route error:", error);
        message.textContent = error.message;
    }
}

// Reset form
function resetForm() {
    routeForm.reset();
    routeIdInput.value = "";

    submitButton.textContent = "Add Route";
    cancelButton.style.display = "none";
}

// Cancel edit
cancelButton.addEventListener("click", () => {
    resetForm();
    message.textContent = "";
});

// Logout
document.getElementById("logout").addEventListener("click", () => {
    localStorage.removeItem("token");
    window.location.href = "index.html";
});

// Load routes when page opens
loadRoutes();