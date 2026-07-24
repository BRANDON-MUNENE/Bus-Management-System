const express = require("express");

const router = express.Router();

const busController = require("../controllers/busController");

// Get all buses
router.get("/", busController.getBuses);

// Get a single bus
router.get("/:id", busController.getBusById);

// Add a new bus
router.post("/", busController.createBus);

// Update a bus
router.put("/:id", busController.updateBus);

// Delete a bus
router.delete("/:id", busController.deleteBus);

module.exports = router;