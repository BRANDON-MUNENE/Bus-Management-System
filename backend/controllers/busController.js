const Bus = require("../models/busModel");

// Get all buses
const getBuses = (req, res) => {

    Bus.getAllBuses((err, results) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        res.json(results);

    });

};

// Get one bus
const getBusById = (req, res) => {

    const id = req.params.id;

    Bus.getBusById(id, (err, results) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Bus not found."
            });
        }

        res.json(results[0]);

    });

};

// Add a new bus
const createBus = (req, res) => {

    Bus.addBus(req.body, (err) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        res.json({
            success: true,
            message: "Bus added successfully."
        });

    });

};

// Update a bus
const updateBus = (req, res) => {

    const id = req.params.id;

    Bus.updateBus(id, req.body, (err) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        res.json({
            success: true,
            message: "Bus updated successfully."
        });

    });

};

// Delete a bus
const deleteBus = (req, res) => {

    const id = req.params.id;

    Bus.deleteBus(id, (err) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        res.json({
            success: true,
            message: "Bus deleted successfully."
        });

    });

};

module.exports = {
    getBuses,
    getBusById,
    createBus,
    updateBus,
    deleteBus
};