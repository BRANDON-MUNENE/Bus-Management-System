const Passenger = require("../models/passengerModel");

// Validate passenger fields
const validatePassenger = (passenger) => {
    const {
        full_name,
        phone_number,
        id_number,
        gender
    } = passenger;

    if (
        !full_name ||
        !phone_number ||
        !id_number ||
        !gender
    ) {
        return "Please complete all required passenger fields.";
    }

    if (String(full_name).trim().length < 2) {
        return "Passenger name must contain at least 2 characters.";
    }

    if (String(phone_number).trim().length < 7) {
        return "Please enter a valid phone number.";
    }

    return null;
};

// Get all passengers
const getPassengers = (req, res) => {
    Passenger.getAllPassengers((err, results) => {
        if (err) {
            console.error("Get passengers error:", err);

            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        res.json(results);
    });
};

// Get one passenger
const getPassengerById = (req, res) => {
    const passengerId = req.params.id;

    Passenger.getPassengerById(
        passengerId,
        (err, results) => {
            if (err) {
                console.error("Get passenger error:", err);

                return res.status(500).json({
                    success: false,
                    message: err.message
                });
            }

            if (results.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Passenger not found."
                });
            }

            res.json(results[0]);
        }
    );
};

// Add passenger
const createPassenger = (req, res) => {
    const validationError = validatePassenger(req.body);

    if (validationError) {
        return res.status(400).json({
            success: false,
            message: validationError
        });
    }

    Passenger.addPassenger(req.body, (err) => {
        if (err) {
            console.error("Create passenger error:", err);

            if (err.code === "ER_DUP_ENTRY") {
                return res.status(409).json({
                    success: false,
                    message:
                        "Phone number or ID number already belongs to another passenger."
                });
            }

            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        res.status(201).json({
            success: true,
            message: "Passenger added successfully."
        });
    });
};

// Update passenger
const updatePassenger = (req, res) => {
    const passengerId = req.params.id;

    const validationError = validatePassenger(req.body);

    if (validationError) {
        return res.status(400).json({
            success: false,
            message: validationError
        });
    }

    Passenger.updatePassenger(
        passengerId,
        req.body,
        (err, result) => {
            if (err) {
                console.error("Update passenger error:", err);

                if (err.code === "ER_DUP_ENTRY") {
                    return res.status(409).json({
                        success: false,
                        message:
                            "Phone number or ID number already belongs to another passenger."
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
                    message: "Passenger not found."
                });
            }

            res.json({
                success: true,
                message: "Passenger updated successfully."
            });
        }
    );
};

// Delete passenger
const deletePassenger = (req, res) => {
    const passengerId = req.params.id;

    Passenger.deletePassenger(
        passengerId,
        (err, result) => {
            if (err) {
                console.error("Delete passenger error:", err);

                return res.status(500).json({
                    success: false,
                    message: err.message
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Passenger not found."
                });
            }

            res.json({
                success: true,
                message: "Passenger deleted successfully."
            });
        }
    );
};

module.exports = {
    getPassengers,
    getPassengerById,
    createPassenger,
    updatePassenger,
    deletePassenger
};