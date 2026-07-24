const Driver = require("../models/driverModel");

// Get all drivers
const getDrivers = (req, res) => {
    Driver.getAllDrivers((err, results) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        res.json(results);
    });
};

// Get one driver
const getDriverById = (req, res) => {
    const id = req.params.id;

    Driver.getDriverById(id, (err, results) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Driver not found."
            });
        }

        res.json(results[0]);
    });
};

// Add driver
const createDriver = (req, res) => {
    const {
        full_name,
        phone,
        license_number,
        experience,
        status
    } = req.body;

    if (
        !full_name ||
        !phone ||
        !license_number ||
        experience === undefined ||
        !status
    ) {
        return res.status(400).json({
            success: false,
            message: "Please complete all driver fields."
        });
    }

    Driver.addDriver(req.body, (err) => {
        if (err) {
            if (err.code === "ER_DUP_ENTRY") {
                return res.status(409).json({
                    success: false,
                    message: "Phone number or licence number already exists."
                });
            }

            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        res.status(201).json({
            success: true,
            message: "Driver added successfully."
        });
    });
};

// Update driver
const updateDriver = (req, res) => {
    const id = req.params.id;

    const {
        full_name,
        phone,
        license_number,
        experience,
        status
    } = req.body;

    if (
        !full_name ||
        !phone ||
        !license_number ||
        experience === undefined ||
        !status
    ) {
        return res.status(400).json({
            success: false,
            message: "Please complete all driver fields."
        });
    }

    Driver.updateDriver(id, req.body, (err, result) => {
        if (err) {
            if (err.code === "ER_DUP_ENTRY") {
                return res.status(409).json({
                    success: false,
                    message: "Phone number or licence number already exists."
                });
            }

            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Driver not found."
            });
        }

        res.json({
            success: true,
            message: "Driver updated successfully."
        });
    });
};

// Delete driver
const deleteDriver = (req, res) => {
    const id = req.params.id;

    Driver.deleteDriver(id, (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Driver not found."
            });
        }

        res.json({
            success: true,
            message: "Driver deleted successfully."
        });
    });
};

module.exports = {
    getDrivers,
    getDriverById,
    createDriver,
    updateDriver,
    deleteDriver
};