const API = "http://localhost:3000/api/drivers";

const driverForm = document.getElementById("driverForm");
const driverIdInput = document.getElementById("driver_id");
const fullNameInput = document.getElementById("full_name");
const phoneInput = document.getElementById("phone");
const licenseNumberInput =
    document.getElementById("license_number");
const experienceInput = document.getElementById("experience");
const statusInput = document.getElementById("status");

const submitButton = document.getElementById("submitButton");
const cancelButton = document.getElementById("cancelButton");

// Protect page
const token = localStorage.getItem("token");

if (!token) {
    window.location.href = "index.html";
}

// Load all drivers
async function loadDrivers() {
    try {
        const response = await fetch(API);
        const drivers = await response.json();

        if (!response.ok) {
            throw new Error(
                drivers.message || "Failed to load drivers."
            );
        }

        let rows = "";

        drivers.forEach((driver) => {
            rows += `
                <tr>
                    <td>${driver.driver_id}</td>
                    <td>${driver.full_name}</td>
                    <td>${driver.phone}</td>
                    <td>${driver.license_number}</td>
                    <td>${driver.experience}</td>
                    <td>${driver.status}</td>

                    <td>
                        <button
                            type="button"
                            onclick="editDriver(${driver.driver_id})"
                        >
                            Edit
                        </button>

                        <button
                            type="button"
                            onclick="deleteDriver(${driver.driver_id})"
                        >
                            Delete
                        </button>
                    </td>
                </tr>
            `;
        });

        document.getElementById("driverTable").innerHTML = rows;
    } catch (error) {
        console.error("Load Error:", error);
        alert("Unable to load drivers.");
    }
}

// Add or update driver
driverForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const driverId = driverIdInput.value;

    const driver = {
        full_name: fullNameInput.value.trim(),
        phone: phoneInput.value.trim(),
        license_number: licenseNumberInput.value.trim(),
        experience: Number(experienceInput.value),
        status: statusInput.value
    };

    const isEditing = driverId !== "";

    const requestUrl = isEditing
        ? `${API}/${driverId}`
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

            body: JSON.stringify(driver)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.message || "The operation failed."
            );
        }

        alert(result.message);

        resetForm();
        loadDrivers();
    } catch (error) {
        console.error("Save Error:", error);
        alert(error.message);
    }
});

// Load selected driver into the form
async function editDriver(id) {
    try {
        const response = await fetch(`${API}/${id}`);
        const driver = await response.json();

        if (!response.ok) {
            throw new Error(
                driver.message || "Failed to load driver details."
            );
        }

        driverIdInput.value = driver.driver_id;
        fullNameInput.value = driver.full_name;
        phoneInput.value = driver.phone;
        licenseNumberInput.value = driver.license_number;
        experienceInput.value = driver.experience;
        statusInput.value = driver.status;

        submitButton.textContent = "Update Driver";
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

// Delete driver
async function deleteDriver(id) {
    const confirmDelete = confirm(
        "Are you sure you want to delete this driver?"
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
                result.message || "Failed to delete driver."
            );
        }

        alert(result.message);

        resetForm();
        loadDrivers();
    } catch (error) {
        console.error("Delete Error:", error);
        alert(error.message);
    }
}

// Reset form to Add mode
function resetForm() {
    driverForm.reset();
    driverIdInput.value = "";

    submitButton.textContent = "Add Driver";
    cancelButton.style.display = "none";
}

// Cancel edit
cancelButton.addEventListener("click", resetForm);

// Logout
document.getElementById("logout").addEventListener("click", () => {
    localStorage.removeItem("token");
    window.location.href = "index.html";
});

// Load drivers when the page opens
loadDrivers();