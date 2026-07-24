const DASHBOARD_API = "http://localhost:3000/api/dashboard/stats";

// Check login
const token = localStorage.getItem("token");

if (!token) {
    window.location.href = "index.html";
}

// Load dashboard statistics
async function loadDashboardStatistics() {
    try {
        const response = await fetch(DASHBOARD_API);

        if (!response.ok) {
            throw new Error("Failed to load dashboard statistics.");
        }

        const data = await response.json();

        document.getElementById("busCount").textContent = data.totalBuses;
        document.getElementById("driverCount").textContent = data.totalDrivers;
        document.getElementById("routeCount").textContent = data.totalRoutes;
        document.getElementById("scheduleCount").textContent = data.totalSchedules;
        document.getElementById("passengerCount").textContent = data.totalPassengers;
        document.getElementById("bookingCount").textContent = data.totalBookings;

    } catch (error) {
        console.error("Dashboard Error:", error);
    }
}

// Logout
document.getElementById("logout").addEventListener("click", () => {
    localStorage.removeItem("token");
    window.location.href = "index.html";
});

// Load statistics when the page opens
loadDashboardStatistics();