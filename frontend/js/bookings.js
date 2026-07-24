document.addEventListener(
    "DOMContentLoaded",
    async () => {
        const BOOKING_API =
            "http://localhost:3000/api/bookings";

        const PASSENGER_API =
            "http://localhost:3000/api/passengers";

        const SCHEDULE_API =
            "http://localhost:3000/api/schedules";

        const bookingForm =
            document.getElementById("bookingForm");

        const bookingTable =
            document.getElementById("bookingTable");

        const bookingIdInput =
            document.getElementById("booking_id");

        const passengerSelect =
            document.getElementById("passenger_id");

        const scheduleSelect =
            document.getElementById("schedule_id");

        const seatNumberInput =
            document.getElementById("seat_number");

        const bookingStatusInput =
            document.getElementById(
                "booking_status"
            );

        const paymentStatusInput =
            document.getElementById(
                "payment_status"
            );

        const submitButton =
            document.getElementById(
                "submitButton"
            );

        const cancelButton =
            document.getElementById(
                "cancelButton"
            );

        const logoutButton =
            document.getElementById("logout");

        const message =
            document.getElementById("message");

        // Protect page
        const token =
            localStorage.getItem("token");

        if (!token) {
            window.location.href =
                "index.html";

            return;
        }

        // Format date safely
        function formatDate(dateValue) {
            if (!dateValue) {
                return "N/A";
            }

            const datePart =
                String(dateValue).split("T")[0];

            const parts =
                datePart.split("-");

            if (parts.length !== 3) {
                return dateValue;
            }

            return `${parts[2]}/${parts[1]}/${parts[0]}`;
        }

        // Format time
        function formatTime(timeValue) {
            if (!timeValue) {
                return "";
            }

            return String(timeValue).slice(0, 5);
        }

        // Format booking date and time
        function formatDateTime(dateValue) {
            if (!dateValue) {
                return "N/A";
            }

            const date =
                new Date(dateValue);

            return date.toLocaleString();
        }

        // Load passengers
        async function loadPassengers() {
            try {
                const response =
                    await fetch(PASSENGER_API);

                const passengers =
                    await response.json();

                if (!response.ok) {
                    throw new Error(
                        passengers.message ||
                        "Failed to load passengers."
                    );
                }

                passengerSelect.innerHTML = `
                    <option value="">
                        Select Passenger
                    </option>
                `;

                passengers.forEach(
                    (passenger) => {
                        passengerSelect.innerHTML += `
                            <option
                                value="${passenger.passenger_id}"
                            >
                                ${passenger.full_name}
                                -
                                ${passenger.phone_number}
                            </option>
                        `;
                    }
                );
            } catch (error) {
                console.error(
                    "Passenger loading error:",
                    error
                );

                message.textContent =
                    error.message;
            }
        }

        // Load schedules
        async function loadSchedules() {
            try {
                const response =
                    await fetch(SCHEDULE_API);

                const schedules =
                    await response.json();

                if (!response.ok) {
                    throw new Error(
                        schedules.message ||
                        "Failed to load schedules."
                    );
                }

                scheduleSelect.innerHTML = `
                    <option value="">
                        Select Schedule
                    </option>
                `;

                schedules.forEach(
                    (schedule) => {
                        scheduleSelect.innerHTML += `
                            <option
                                value="${schedule.schedule_id}"
                            >
                                ${schedule.route_code}
                                -
                                ${schedule.origin}
                                to
                                ${schedule.destination}
                                -
                                ${formatDate(
                                    schedule.departure_date
                                )}
                                ${formatTime(
                                    schedule.departure_time
                                )}
                            </option>
                        `;
                    }
                );
            } catch (error) {
                console.error(
                    "Schedule loading error:",
                    error
                );

                message.textContent =
                    error.message;
            }
        }

        // Load bookings
        async function loadBookings() {
            try {
                const response =
                    await fetch(BOOKING_API);

                const bookings =
                    await response.json();

                if (!response.ok) {
                    throw new Error(
                        bookings.message ||
                        "Failed to load bookings."
                    );
                }

                bookingTable.innerHTML = "";

                if (bookings.length === 0) {
                    bookingTable.innerHTML = `
                        <tr>
                            <td colspan="9">
                                No bookings found.
                            </td>
                        </tr>
                    `;

                    return;
                }

                bookings.forEach((booking) => {
                    const row =
                        document.createElement("tr");

                    row.innerHTML = `
                        <td>
                            ${booking.booking_id}
                        </td>

                        <td>
                            ${booking.passenger_name}
                            <br>
                            <small>
                                ${booking.phone_number}
                            </small>
                        </td>

                        <td>
                            ${booking.schedule_id}
                            <br>
                            <small>
                                ${formatDate(
                                    booking.departure_date
                                )}
                                ${formatTime(
                                    booking.departure_time
                                )}
                            </small>
                        </td>

                        <td>
                            ${booking.route_code}
                            -
                            ${booking.origin}
                            to
                            ${booking.destination}
                        </td>

                        <td>
                            ${booking.seat_number}
                        </td>

                        <td>
                            ${booking.booking_status}
                        </td>

                        <td>
                            ${booking.payment_status}
                        </td>

                        <td>
                            ${formatDateTime(
                                booking.booking_date
                            )}
                        </td>

                        <td>
                            <button
                                type="button"
                                class="edit-booking"
                                data-id="${booking.booking_id}"
                            >
                                Edit
                            </button>

                            <button
                                type="button"
                                class="delete-booking"
                                data-id="${booking.booking_id}"
                            >
                                Delete
                            </button>
                        </td>
                    `;

                    bookingTable.appendChild(row);
                });
            } catch (error) {
                console.error(
                    "Booking loading error:",
                    error
                );

                bookingTable.innerHTML = `
                    <tr>
                        <td colspan="9">
                            ${error.message}
                        </td>
                    </tr>
                `;
            }
        }

        // Add or update booking
        bookingForm.addEventListener(
            "submit",
            async (event) => {
                event.preventDefault();

                const bookingId =
                    bookingIdInput.value;

                const bookingData = {
                    passenger_id:
                        Number(
                            passengerSelect.value
                        ),

                    schedule_id:
                        Number(
                            scheduleSelect.value
                        ),

                    seat_number:
                        seatNumberInput.value
                            .trim()
                            .toUpperCase(),

                    booking_status:
                        bookingStatusInput.value,

                    payment_status:
                        paymentStatusInput.value
                };

                const isEditing =
                    bookingId !== "";

                const requestUrl =
                    isEditing
                        ? `${BOOKING_API}/${bookingId}`
                        : BOOKING_API;

                const requestMethod =
                    isEditing
                        ? "PUT"
                        : "POST";

                try {
                    submitButton.disabled = true;

                    const response =
                        await fetch(
                            requestUrl,
                            {
                                method:
                                    requestMethod,

                                headers: {
                                    "Content-Type":
                                        "application/json"
                                },

                                body:
                                    JSON.stringify(
                                        bookingData
                                    )
                            }
                        );

                    const data =
                        await response.json();

                    if (!response.ok) {
                        throw new Error(
                            data.message ||
                            "The booking operation failed."
                        );
                    }

                    alert(data.message);

                    message.textContent =
                        data.message;

                    resetForm();

                    await loadBookings();
                } catch (error) {
                    console.error(
                        "Booking save error:",
                        error
                    );

                    alert(error.message);

                    message.textContent =
                        error.message;
                } finally {
                    submitButton.disabled = false;
                }
            }
        );

        // Handle table buttons
        bookingTable.addEventListener(
            "click",
            async (event) => {
                const button =
                    event.target;

                if (
                    button.classList.contains(
                        "edit-booking"
                    )
                ) {
                    await editBooking(
                        button.dataset.id
                    );
                }

                if (
                    button.classList.contains(
                        "delete-booking"
                    )
                ) {
                    await deleteBooking(
                        button.dataset.id
                    );
                }
            }
        );

        // Load booking into form
        async function editBooking(
            bookingId
        ) {
            try {
                const response =
                    await fetch(
                        `${BOOKING_API}/${bookingId}`
                    );

                const booking =
                    await response.json();

                if (!response.ok) {
                    throw new Error(
                        booking.message ||
                        "Failed to load booking details."
                    );
                }

                bookingIdInput.value =
                    booking.booking_id;

                passengerSelect.value =
                    booking.passenger_id;

                scheduleSelect.value =
                    booking.schedule_id;

                seatNumberInput.value =
                    booking.seat_number;

                bookingStatusInput.value =
                    booking.booking_status;

                paymentStatusInput.value =
                    booking.payment_status;

                submitButton.textContent =
                    "Update Booking";

                cancelButton.style.display =
                    "inline-block";

                message.textContent =
                    "Editing booking.";

                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });
            } catch (error) {
                console.error(
                    "Booking edit error:",
                    error
                );

                alert(error.message);

                message.textContent =
                    error.message;
            }
        }

        // Delete booking
        async function deleteBooking(
            bookingId
        ) {
            const confirmed = confirm(
                "Are you sure you want to delete this booking?"
            );

            if (!confirmed) {
                return;
            }

            try {
                const response =
                    await fetch(
                        `${BOOKING_API}/${bookingId}`,
                        {
                            method: "DELETE"
                        }
                    );

                const data =
                    await response.json();

                if (!response.ok) {
                    throw new Error(
                        data.message ||
                        "Failed to delete booking."
                    );
                }

                alert(data.message);

                message.textContent =
                    data.message;

                resetForm();

                await loadBookings();
            } catch (error) {
                console.error(
                    "Booking deletion error:",
                    error
                );

                alert(error.message);

                message.textContent =
                    error.message;
            }
        }

        // Reset form
        function resetForm() {
            bookingForm.reset();

            bookingIdInput.value = "";

            submitButton.textContent =
                "Add Booking";

            cancelButton.style.display =
                "none";
        }

        // Cancel editing
        cancelButton.addEventListener(
            "click",
            () => {
                resetForm();
                message.textContent = "";
            }
        );

        // Logout
        logoutButton.addEventListener(
            "click",
            () => {
                localStorage.removeItem(
                    "token"
                );

                window.location.href =
                    "index.html";
            }
        );

        await loadPassengers();
        await loadSchedules();
        await loadBookings();
    }
);