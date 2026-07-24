const express = require("express");

const router = express.Router();

const routeController = require("../controllers/routeController");

// Get all routes
router.get("/", routeController.getRoutes);

// Get one route
router.get("/:id", routeController.getRouteById);

// Add a route
router.post("/", routeController.createRoute);

// Update a route
router.put("/:id", routeController.updateRoute);

// Delete a route
router.delete("/:id", routeController.deleteRoute);

module.exports = router;