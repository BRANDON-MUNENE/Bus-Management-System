document.addEventListener("DOMContentLoaded", async () => {
    const SCHEDULE_API = "http://localhost:3000/api/schedules";
    const BUS_API = "http://localhost:3000/api/buses";
    const DRIVER_API = "http://localhost:3000/api/drivers";
    const ROUTE_API = "http://localhost:3000/api/routes";

    const scheduleForm = document.getElementById("scheduleForm");
    const scheduleTable = document.getElementById("scheduleTable");
    const message = document.getElementById("message");

    const scheduleIdInput = document.getElementById("schedule_id");
    const busSelect = document.getElementById("bus_id");
    const driverSelect = document.getElementById("driver_id");
    const routeSelect = document.getElementById("route_id");

    const departureDateInput =
        document.getElementById("departure_date");

    const departureTimeInput =
        document.getElementById("departure_time");

    const arrivalTimeInput =
        document.getElementById("arrival_time");

    const statusInput = document.getElementById("status");

    const submitButton = document.getElementById("submitButton");
    const cancelButton = document.getElementById("cancelButton");
    const logoutButton = document.getElementById("logout");

    // Protect page
    const token = localStorage.getItem("token");

    if (!token) {
        window.location.href = "index.html";
        return;
    }

    // Format MySQL date for HTML date input
    function formatDateForInput(dateValue) {
        if (!dateValue) {
            return "";
        }

        return String(dateValue).split("T")[0];
    }

    // Format date for table display
    function formatDateForDisplay(dateValue) {
        if (!dateValue) {
            return "";
        }

        const datePart = String(dateValue).split("T")[0];
        const parts = datePart.split("-");

        if (parts.length !== 3) {
            return dateValue;
        }

        return `${parts[2]}/${parts[1]}/${parts[0]}`;
    }

    // Remove seconds from database time
    function formatTime(timeValue) {
        if (!timeValue) {
            return "";
        }

        return String(timeValue).slice(0, 5);
    }

    // Load buses
    async function loadBuses() {
        try {
            const response = await fetch(BUS_API);
            const buses = await response.json();

            if (!response.ok) {
                throw new Error(
                    buses.message || "Failed to load buses."
                );
            }

            busSelect.innerHTML =
                `<option value="">Select Bus</option>`;

            buses.forEach((bus) => {
                busSelect.innerHTML += `
                    <option value="${bus.bus_id}">
                        ${bus.bus_number} - ${bus.plate_number}
                    </option>
                `;
            });
        } catch (error) {
            console.error("Bus loading error:", error);
            message.textContent = error.message;
        }
    }

    // Load drivers
    async function loadDrivers() {
        try {
            const response = await fetch(DRIVER_API);
            const drivers = await response.json();

            if (!response.ok) {
                throw new Error(
                    drivers.message || "Failed to load drivers."
                );
            }

            driverSelect.innerHTML =
                `<option value="">Select Driver</option>`;

            drivers.forEach((driver) => {
                driverSelect.innerHTML += `
                    <option value="${driver.driver_id}">
                        ${driver.full_name}
                    </option>
                `;
            });
        } catch (error) {
            console.error("Driver loading error:", error);
            message.textContent = error.message;
        }
    }

    // Load routes
    async function loadRoutes() {
        try {
            const response = await fetch(ROUTE_API);
            const routes = await response.json();

            if (!response.ok) {
                throw new Error(
                    routes.message || "Failed to load routes."
                );
            }

            routeSelect.innerHTML =
                `<option value="">Select Route</option>`;

            routes.forEach((route) => {
                routeSelect.innerHTML += `
                    <option value="${route.route_id}">
                        ${route.route_code} -
                        ${route.origin} to ${route.destination}
                    </option>
                `;
            });
        } catch (error) {
            console.error("Route loading error:", error);
            message.textContent = error.message;
        }
    }

    // Load schedules
    async function loadSchedules() {
        try {
            const response = await fetch(SCHEDULE_API);
            const schedules = await response.json();

            if (!response.ok) {
                throw new Error(
                    schedules.message ||
                    "Failed to load schedules."
                );
            }

            scheduleTable.innerHTML = "";

            if (schedules.length === 0) {
                scheduleTable.innerHTML = `
                    <tr>
                        <td colspan="9">
                            No schedules found.
                        </td>
                    </tr>
                `;

                return;
            }

            schedules.forEach((schedule) => {
                const row = document.createElement("tr");

                row.innerHTML = `
                    <td>${schedule.schedule_id}</td>

                    <td>
                        ${schedule.bus_number}
                        (${schedule.plate_number})
                    </td>

                    <td>${schedule.driver_name}</td>

                    <td>
                        ${schedule.route_code} -
                        ${schedule.origin} to
                        ${schedule.destination}
                    </td>

                    <td>
                        ${formatDateForDisplay(
                            schedule.departure_date
                        )}
                    </td>

                    <td>
                        ${formatTime(schedule.departure_time)}
                    </td>

                    <td>
                        ${formatTime(schedule.arrival_time)}
                    </td>

                    <td>${schedule.status}</td>

                    <td>
                        <button
                            type="button"
                            class="edit-schedule"
                            data-id="${schedule.schedule_id}"
                        >
                            Edit
                        </button>

                        <button
                            type="button"
                            class="delete-schedule"
                            data-id="${schedule.schedule_id}"
                        >
                            Delete
                        </button>
                    </td>
                `;

                scheduleTable.appendChild(row);
            });
        } catch (error) {
            console.error("Schedule loading error:", error);

            scheduleTable.innerHTML = `
                <tr>
                    <td colspan="9">
                        ${error.message}
                    </td>
                </tr>
            `;
        }
    }

    // Add or update schedule
    scheduleForm.addEventListener(
        "submit",
        async (event) => {
            event.preventDefault();

            const scheduleId = scheduleIdInput.value;

            const scheduleData = {
                bus_id: Number(busSelect.value),
                driver_id: Number(driverSelect.value),
                route_id: Number(routeSelect.value),
                departure_date: departureDateInput.value,
                departure_time: departureTimeInput.value,
                arrival_time: arrivalTimeInput.value,
                status: statusInput.value
            };

            if (
                scheduleData.arrival_time <=
                scheduleData.departure_time
            ) {
                alert(
                    "Arrival time must be later than departure time."
                );

                return;
            }

            const isEditing = scheduleId !== "";

            const requestUrl = isEditing
                ? `${SCHEDULE_API}/${scheduleId}`
                : SCHEDULE_API;

            const requestMethod = isEditing
                ? "PUT"
                : "POST";

            try {
                submitButton.disabled = true;

                const response = await fetch(requestUrl, {
                    method: requestMethod,

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(scheduleData)
                });

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message ||
                        "The schedule operation failed."
                    );
                }

                alert(data.message);
                message.textContent = data.message;

                resetForm();
                await loadSchedules();
            } catch (error) {
                console.error("Schedule save error:", error);

                alert(error.message);
                message.textContent = error.message;
            } finally {
                submitButton.disabled = false;
            }
        }
    );

    // Handle Edit and Delete buttons
    scheduleTable.addEventListener(
        "click",
        async (event) => {
            const button = event.target;

            if (
                button.classList.contains("edit-schedule")
            ) {
                await editSchedule(button.dataset.id);
            }

            if (
                button.classList.contains("delete-schedule")
            ) {
                await deleteSchedule(button.dataset.id);
            }
        }
    );

    // Edit schedule
    async function editSchedule(scheduleId) {
        try {
            const response = await fetch(
                `${SCHEDULE_API}/${scheduleId}`
            );

            const schedule = await response.json();

            if (!response.ok) {
                throw new Error(
                    schedule.message ||
                    "Failed to load schedule details."
                );
            }

            scheduleIdInput.value = schedule.schedule_id;
            busSelect.value = schedule.bus_id;
            driverSelect.value = schedule.driver_id;
            routeSelect.value = schedule.route_id;

            departureDateInput.value = formatDateForInput(
                schedule.departure_date
            );

            departureTimeInput.value = formatTime(
                schedule.departure_time
            );

            arrivalTimeInput.value = formatTime(
                schedule.arrival_time
            );

            statusInput.value = schedule.status;

            submitButton.textContent = "Update Schedule";
            cancelButton.style.display = "inline-block";

            message.textContent = "Editing schedule.";

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        } catch (error) {
            console.error("Edit schedule error:", error);

            alert(error.message);
            message.textContent = error.message;
        }
    }

    // Delete schedule
    async function deleteSchedule(scheduleId) {
        const confirmed = confirm(
            "Are you sure you want to delete this schedule?"
        );

        if (!confirmed) {
            return;
        }

        try {
            const response = await fetch(
                `${SCHEDULE_API}/${scheduleId}`,
                {
                    method: "DELETE"
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message ||
                    "Failed to delete schedule."
                );
            }

            alert(data.message);
            message.textContent = data.message;

            resetForm();
            await loadSchedules();
        } catch (error) {
            console.error("Schedule deletion error:", error);

            alert(error.message);
            message.textContent = error.message;
        }
    }

    // Reset form
    function resetForm() {
        scheduleForm.reset();
        scheduleIdInput.value = "";

        submitButton.textContent = "Add Schedule";
        cancelButton.style.display = "none";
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

    await loadBuses();
    await loadDrivers();
    await loadRoutes();
    await loadSchedules();
});