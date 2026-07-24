document.addEventListener("DOMContentLoaded", () => {

    const API = "http://localhost:3000/api/reports";

    // Protect page
    const token = localStorage.getItem("token");

    if (!token) {
        window.location.href = "index.html";
        return;
    }

    // Summary cards
    const totalBuses = document.getElementById("totalBuses");
    const totalDrivers = document.getElementById("totalDrivers");
    const totalRoutes = document.getElementById("totalRoutes");
    const totalSchedules = document.getElementById("totalSchedules");
    const totalPassengers = document.getElementById("totalPassengers");
    const totalBookings = document.getElementById("totalBookings");
    const confirmedBookings = document.getElementById("confirmedBookings");
    const paidBookings = document.getElementById("paidBookings");
    const totalRevenue = document.getElementById("totalRevenue");

    // Tables
    const bookingStatusTable = document.getElementById("bookingStatusTable");
    const paymentStatusTable = document.getElementById("paymentStatusTable");
    const routeTable = document.getElementById("routeTable");
    const recentBookings = document.getElementById("recentBookings");

    // Buttons
    const filterButton = document.getElementById("filterButton");
    const printButton = document.getElementById("printButton");
    const logoutButton = document.getElementById("logout");

    function formatMoney(amount) {
        return "KES " + Number(amount || 0).toLocaleString(undefined, {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }

    function formatDate(date) {
        if (!date) return "N/A";
        return new Date(date).toLocaleString();
    }

    async function loadSummary() {

        const response = await fetch(`${API}/summary`);
        const data = await response.json();

        totalBuses.textContent = data.total_buses;
        totalDrivers.textContent = data.total_drivers;
        totalRoutes.textContent = data.total_routes;
        totalSchedules.textContent = data.total_schedules;
        totalPassengers.textContent = data.total_passengers;
        totalBookings.textContent = data.total_bookings;
        confirmedBookings.textContent = data.confirmed_bookings;
        paidBookings.textContent = data.paid_bookings;
        totalRevenue.textContent = formatMoney(data.total_revenue);

    }

    async function loadBookingStatus() {

        const response = await fetch(`${API}/booking-status`);
        const data = await response.json();

        bookingStatusTable.innerHTML = "";

        data.forEach(item => {

            bookingStatusTable.innerHTML += `
                <tr>
                    <td>${item.booking_status}</td>
                    <td>${item.total}</td>
                </tr>
            `;

        });

    }

    async function loadPaymentStatus() {

        const response = await fetch(`${API}/payment-status`);
        const data = await response.json();

        paymentStatusTable.innerHTML = "";

        data.forEach(item => {

            paymentStatusTable.innerHTML += `
                <tr>
                    <td>${item.payment_status}</td>
                    <td>${item.total}</td>
                    <td>${formatMoney(item.total_amount)}</td>
                </tr>
            `;

        });

    }

    async function loadRoutes() {

        const response = await fetch(`${API}/routes`);
        const data = await response.json();

        routeTable.innerHTML = "";

        data.forEach(route => {

            routeTable.innerHTML += `
                <tr>

                    <td>

                        ${route.route_code}

                        <br>

                        <small>

                        ${route.origin} → ${route.destination}

                        </small>

                    </td>

                    <td>${route.total_bookings}</td>

                    <td>${route.confirmed_bookings}</td>

                    <td>${formatMoney(route.total_revenue)}</td>

                </tr>
            `;

        });

    }

    async function loadRecentBookings() {

        const response = await fetch(`${API}/recent-bookings?limit=10`);
        const data = await response.json();

        recentBookings.innerHTML = "";

        data.forEach(booking => {

            recentBookings.innerHTML += `

            <tr>

                <td>${booking.booking_id}</td>

                <td>${booking.passenger_name}</td>

                <td>

                    ${booking.route_code}

                    <br>

                    <small>

                    ${booking.origin} → ${booking.destination}

                    </small>

                </td>

                <td>${booking.seat_number}</td>

                <td>${formatMoney(booking.booking_amount)}</td>

                <td>${booking.booking_status}</td>

                <td>${booking.payment_status}</td>

                <td>${formatDate(booking.booking_date)}</td>

            </tr>

            `;

        });

    }

    async function filterBookings() {

        const startDate =
            document.getElementById("startDate").value;

        const endDate =
            document.getElementById("endDate").value;

        if (!startDate || !endDate) {

            alert("Please select both dates.");

            return;

        }

        const bookingResponse = await fetch(

            `${API}/bookings?startDate=${startDate}&endDate=${endDate}`

        );

        const bookingData = await bookingResponse.json();

        recentBookings.innerHTML = "";

        bookingData.forEach(booking => {

            recentBookings.innerHTML += `

            <tr>

                <td>${booking.booking_id}</td>

                <td>${booking.passenger_name}</td>

                <td>

                    ${booking.route_code}

                    <br>

                    <small>

                    ${booking.origin} → ${booking.destination}

                    </small>

                </td>

                <td>${booking.seat_number}</td>

                <td>${formatMoney(booking.booking_amount)}</td>

                <td>${booking.booking_status}</td>

                <td>${booking.payment_status}</td>

                <td>${formatDate(booking.booking_date)}</td>

            </tr>

            `;

        });

        const revenueResponse = await fetch(

            `${API}/revenue?startDate=${startDate}&endDate=${endDate}`

        );

        const revenue = await revenueResponse.json();

        totalRevenue.textContent =
            formatMoney(revenue.total_revenue);

    }

    filterButton.addEventListener("click", filterBookings);

    printButton.addEventListener("click", () => {

        window.print();

    });

    logoutButton.addEventListener("click", () => {

        localStorage.removeItem("token");

        window.location.href = "index.html";

    });

    async function initialise() {

        try {

            await loadSummary();

            await loadBookingStatus();

            await loadPaymentStatus();

            await loadRoutes();

            await loadRecentBookings();

        } catch (error) {

            console.error(error);

            alert("Failed to load reports.");

        }

    }

    initialise();

});