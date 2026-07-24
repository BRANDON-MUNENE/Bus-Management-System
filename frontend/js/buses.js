const API = "http://localhost:3000/api/buses";

const busForm = document.getElementById("busForm");
const busIdInput = document.getElementById("bus_id");
const busNumberInput = document.getElementById("bus_number");
const plateNumberInput = document.getElementById("plate_number");
const capacityInput = document.getElementById("capacity");
const busTypeInput = document.getElementById("bus_type");
const statusInput = document.getElementById("status");
const submitButton = document.getElementById("submitButton");
const cancelButton = document.getElementById("cancelButton");

// Protect page
const token = localStorage.getItem("token");

if (!token) {
    window.location.href = "index.html";
}

// Load all buses
async function loadBuses() {
    try {
        const response = await fetch(API);
        const buses = await response.json();

        if (!response.ok) {
            throw new Error(
                buses.message || "Failed to load buses."
            );
        }

        let rows = "";

        buses.forEach((bus) => {
            rows += `
                <tr>
                    <td>${bus.bus_id}</td>
                    <td>${bus.bus_number}</td>
                    <td>${bus.plate_number}</td>
                    <td>${bus.capacity}</td>
                    <td>${bus.bus_type}</td>
                    <td>${bus.status}</td>

                    <td>
                        <button
                            type="button"
                            onclick="editBus(${bus.bus_id})"
                        >
                            Edit
                        </button>

                        <button
                            type="button"
                            onclick="deleteBus(${bus.bus_id})"
                        >
                            Delete
                        </button>
                    </td>
                </tr>
            `;
        });

        document.getElementById("busTable").innerHTML = rows;
    } catch (error) {
        console.error("Load Error:", error);
        alert("Unable to load buses.");
    }
}

// Add or update bus
busForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const busId = busIdInput.value;

    const bus = {
        bus_number: busNumberInput.value.trim(),
        plate_number: plateNumberInput.value.trim(),
        capacity: Number(capacityInput.value),
        bus_type: busTypeInput.value.trim(),
        status: statusInput.value
    };

    const isEditing = busId !== "";

    const requestUrl = isEditing
        ? `${API}/${busId}`
        : API;

    const requestMethod = isEditing
        ? "PUT"
        : "POST";

    try {
        const response = await fetch(requestUrl, {
            method: requestMethod,

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(bus)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.message || "The operation failed."
            );
        }

        alert(result.message);

        resetForm();
        loadBuses();
    } catch (error) {
        console.error("Save Error:", error);
        alert(error.message);
    }
});

// Load selected bus into form
async function editBus(id) {
    try {
        const response = await fetch(`${API}/${id}`);
        const bus = await response.json();

        if (!response.ok) {
            throw new Error(
                bus.message || "Failed to load bus details."
            );
        }

        busIdInput.value = bus.bus_id;
        busNumberInput.value = bus.bus_number;
        plateNumberInput.value = bus.plate_number;
        capacityInput.value = bus.capacity;
        busTypeInput.value = bus.bus_type;
        statusInput.value = bus.status;

        submitButton.textContent = "Update Bus";
        cancelButton.style.display = "inline-block";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    } catch (error) {
        console.error("Edit Error:", error);
        alert(error.message);
    }
}

// Delete bus
async function deleteBus(id) {
    const confirmDelete = confirm(
        "Are you sure you want to delete this bus?"
    );

    if (!confirmDelete) {
        return;
    }

    try {
        const response = await fetch(`${API}/${id}`, {
            method: "DELETE"
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.message || "Failed to delete bus."
            );
        }

        alert(result.message);

        resetForm();
        loadBuses();
    } catch (error) {
        console.error("Delete Error:", error);
        alert(error.message);
    }
}

// Reset form to add mode
function resetForm() {
    busForm.reset();
    busIdInput.value = "";

    submitButton.textContent = "Add Bus";
    cancelButton.style.display = "none";
}

// Cancel editing
cancelButton.addEventListener("click", resetForm);

// Logout
document.getElementById("logout").addEventListener("click", () => {
    localStorage.removeItem("token");
    window.location.href = "index.html";
});

// Load buses when page opens
loadBuses();