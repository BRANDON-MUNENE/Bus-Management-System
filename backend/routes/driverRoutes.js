const express = require("express");

const router = express.Router();

const driverController = require("../controllers/driverController");

// Get all drivers
router.get("/", driverController.getDrivers);

// Get one driver
router.get("/:id", driverController.getDriverById);

// Add driver
router.post("/", driverController.createDriver);

// Update driver
router.put("/:id", driverController.updateDriver);

// Delete driver
router.delete("/:id", driverController.deleteDriver);

module.exports = router;