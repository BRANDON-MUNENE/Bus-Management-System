const db = require("../config/db");

const getDashboardStats = (callback) => {
    const sql = `
        SELECT
            (SELECT COUNT(*) FROM buses) AS totalBuses,
            (SELECT COUNT(*) FROM drivers) AS totalDrivers,
            (SELECT COUNT(*) FROM routes) AS totalRoutes,
            (SELECT COUNT(*) FROM schedules) AS totalSchedules,
            (SELECT COUNT(*) FROM passengers) AS totalPassengers,
            (SELECT COUNT(*) FROM bookings) AS totalBookings
    `;

    db.query(sql, (err, results) => {
        if (err) {
            return callback(err);
        }

        callback(null, results[0]);
    });
};

module.exports = {
    getDashboardStats
};