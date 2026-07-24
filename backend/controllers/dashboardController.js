const Dashboard = require("../models/dashboardModel");

// Get dashboard statistics
const getDashboardStats = (req, res) => {
    Dashboard.getDashboardStats((err, stats) => {
        if (err) {
            console.error("Dashboard statistics error:", err);

            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        res.json(stats);
    });
};

module.exports = {
    getDashboardStats
};