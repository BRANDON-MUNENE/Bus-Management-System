document.addEventListener("DOMContentLoaded", () => {
    const PASSENGER_API =
        "http://localhost:3000/api/passengers";

    const passengerForm =
        document.getElementById("passengerForm");

    const passengerTable =
        document.getElementById("passengerTable");

    const passengerIdInput =
        document.getElementById("passenger_id");

    const fullNameInput =
        document.getElementById("full_name");

    const phoneNumberInput =
        document.getElementById("phone_number");

    const emailInput =
        document.getElementById("email");

    const idNumberInput =
        document.getElementById("id_number");

    const genderInput =
        document.getElementById("gender");

    const submitButton =
        document.getElementById("submitButton");

    const cancelButton =
        document.getElementById("cancelButton");

    const logoutButton =
        document.getElementById("logout");

    const message =
        document.getElementById("message");

    // Protect page
    const token = localStorage.getItem("token");

    if (!token) {
        window.location.href = "index.html";
        return;
    }

    // Load all passengers
    async function loadPassengers() {
        try {
            const response = await fetch(PASSENGER_API);
            const passengers = await response.json();

            if (!response.ok) {
                throw new Error(
                    passengers.message ||
                    "Failed to load passengers."
                );
            }

            passengerTable.innerHTML = "";

            if (passengers.length === 0) {
                passengerTable.innerHTML = `
                    <tr>
                        <td colspan="7">
                            No passengers found.
                        </td>
                    </tr>
                `;

                return;
            }

            passengers.forEach((passenger) => {
                const row = document.createElement("tr");

                row.innerHTML = `
                    <td>${passenger.passenger_id}</td>
                    <td>${passenger.full_name}</td>
                    <td>${passenger.phone_number}</td>
                    <td>${passenger.email || "N/A"}</td>
                    <td>${passenger.id_number}</td>
                    <td>${passenger.gender}</td>

                    <td>
                        <button
                            type="button"
                            class="edit-passenger"
                            data-id="${passenger.passenger_id}"
                        >
                            Edit
                        </button>

                        <button
                            type="button"
                            class="delete-passenger"
                            data-id="${passenger.passenger_id}"
                        >
                            Delete
                        </button>
                    </td>
                `;

                passengerTable.appendChild(row);
            });
        } catch (error) {
            console.error(
                "Passenger loading error:",
                error
            );

            passengerTable.innerHTML = `
                <tr>
                    <td colspan="7">
                        ${error.message}
                    </td>
                </tr>
            `;
        }
    }

    // Add or update passenger
    passengerForm.addEventListener(
        "submit",
        async (event) => {
            event.preventDefault();

            const passengerId =
                passengerIdInput.value;

            const passengerData = {
                full_name:
                    fullNameInput.value.trim(),

                phone_number:
                    phoneNumberInput.value.trim(),

                email:
                    emailInput.value.trim(),

                id_number:
                    idNumberInput.value.trim(),

                gender:
                    genderInput.value
            };

            const isEditing = passengerId !== "";

            const requestUrl = isEditing
                ? `${PASSENGER_API}/${passengerId}`
                : PASSENGER_API;

            const requestMethod = isEditing
                ? "PUT"
                : "POST";

            try {
                submitButton.disabled = true;

                const response = await fetch(
                    requestUrl,
                    {
                        method: requestMethod,

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body: JSON.stringify(
                            passengerData
                        )
                    }
                );

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message ||
                        "The passenger operation failed."
                    );
                }

                alert(data.message);
                message.textContent = data.message;

                resetForm();
                await loadPassengers();
            } catch (error) {
                console.error(
                    "Passenger save error:",
                    error
                );

                alert(error.message);
                message.textContent = error.message;
            } finally {
                submitButton.disabled = false;
            }
        }
    );

    // Handle Edit and Delete buttons
    passengerTable.addEventListener(
        "click",
        async (event) => {
            const button = event.target;

            if (
                button.classList.contains(
                    "edit-passenger"
                )
            ) {
                await editPassenger(
                    button.dataset.id
                );
            }

            if (
                button.classList.contains(
                    "delete-passenger"
                )
            ) {
                await deletePassenger(
                    button.dataset.id
                );
            }
        }
    );

    // Edit passenger
    async function editPassenger(passengerId) {
        try {
            const response = await fetch(
                `${PASSENGER_API}/${passengerId}`
            );

            const passenger = await response.json();

            if (!response.ok) {
                throw new Error(
                    passenger.message ||
                    "Failed to load passenger details."
                );
            }

            passengerIdInput.value =
                passenger.passenger_id;

            fullNameInput.value =
                passenger.full_name;

            phoneNumberInput.value =
                passenger.phone_number;

            emailInput.value =
                passenger.email || "";

            idNumberInput.value =
                passenger.id_number;

            genderInput.value =
                passenger.gender;

            submitButton.textContent =
                "Update Passenger";

            cancelButton.style.display =
                "inline-block";

            message.textContent =
                "Editing passenger.";

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        } catch (error) {
            console.error(
                "Passenger edit error:",
                error
            );

            alert(error.message);
            message.textContent = error.message;
        }
    }

    // Delete passenger
    async function deletePassenger(passengerId) {
        const confirmed = confirm(
            "Are you sure you want to delete this passenger?"
        );

        if (!confirmed) {
            return;
        }

        try {
            const response = await fetch(
                `${PASSENGER_API}/${passengerId}`,
                {
                    method: "DELETE"
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message ||
                    "Failed to delete passenger."
                );
            }

            alert(data.message);
            message.textContent = data.message;

            resetForm();
            await loadPassengers();
        } catch (error) {
            console.error(
                "Passenger deletion error:",
                error
            );

            alert(error.message);
            message.textContent = error.message;
        }
    }

    // Reset form
    function resetForm() {
        passengerForm.reset();
        passengerIdInput.value = "";

        submitButton.textContent =
            "Add Passenger";

        cancelButton.style.display =
            "none";
    }

    // Cancel editing
    cancelButton.addEventListener("click", () => {
        resetForm();
        message.textContent = "";
    });

    // Logout
    logoutButton.addEventListener("click", () => {
        localStorage.removeItem("token");
        window.location.href = "index.html";
    });

    loadPassengers();
});