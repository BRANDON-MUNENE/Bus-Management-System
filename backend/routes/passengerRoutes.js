const express = require("express");

const router = express.Router();

const passengerController = require(
    "../controllers/passengerController"
);

// Get all passengers
router.get("/", passengerController.getPassengers);

// Get one passenger
router.get("/:id", passengerController.getPassengerById);

// Add passenger
router.post("/", passengerController.createPassenger);

// Update passenger
router.put("/:id", passengerController.updatePassenger);

// Delete passenger
router.delete("/:id", passengerController.deletePassenger);

module.exports = router;