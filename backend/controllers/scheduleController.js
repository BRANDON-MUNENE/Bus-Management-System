const Schedule = require("../models/scheduleModel");

// Validate schedule fields
const validateSchedule = (schedule) => {
    const {
        bus_id,
        driver_id,
        route_id,
        departure_date,
        departure_time,
        arrival_time,
        status
    } = schedule;

    if (
        !bus_id ||
        !driver_id ||
        !route_id ||
        !departure_date ||
        !departure_time ||
        !arrival_time ||
        !status
    ) {
        return "Please complete all schedule fields.";
    }

    if (arrival_time <= departure_time) {
        return "Arrival time must be later than departure time.";
    }

    return null;
};

// Get all schedules
const getSchedules = (req, res) => {
    Schedule.getAllSchedules((err, results) => {
        if (err) {
            console.error("Get schedules error:", err);

            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        res.json(results);
    });
};

// Get one schedule
const getScheduleById = (req, res) => {
    const id = req.params.id;

    Schedule.getScheduleById(id, (err, results) => {
        if (err) {
            console.error("Get schedule error:", err);

            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Schedule not found."
            });
        }

        res.json(results[0]);
    });
};

// Add schedule
const createSchedule = (req, res) => {
    const validationError = validateSchedule(req.body);

    if (validationError) {
        return res.status(400).json({
            success: false,
            message: validationError
        });
    }

    Schedule.addSchedule(req.body, (err) => {
        if (err) {
            console.error("Create schedule error:", err);

            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        res.status(201).json({
            success: true,
            message: "Schedule added successfully."
        });
    });
};

// Update schedule
const updateSchedule = (req, res) => {
    const id = req.params.id;

    const validationError = validateSchedule(req.body);

    if (validationError) {
        return res.status(400).json({
            success: false,
            message: validationError
        });
    }

    Schedule.updateSchedule(id, req.body, (err, result) => {
        if (err) {
            console.error("Update schedule error:", err);

            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Schedule not found."
            });
        }

        res.json({
            success: true,
            message: "Schedule updated successfully."
        });
    });
};

// Delete schedule
const deleteSchedule = (req, res) => {
    const id = req.params.id;

    Schedule.deleteSchedule(id, (err, result) => {
        if (err) {
            console.error("Delete schedule error:", err);

            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Schedule not found."
            });
        }

        res.json({
            success: true,
            message: "Schedule deleted successfully."
        });
    });
};

module.exports = {
    getSchedules,
    getScheduleById,
    createSchedule,
    updateSchedule,
    deleteSchedule
};