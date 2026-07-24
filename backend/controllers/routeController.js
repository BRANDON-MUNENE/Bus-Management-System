const Route = require("../models/routeModel");

// Get all routes
const getRoutes = (req, res) => {
    Route.getAllRoutes((err, results) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        res.json(results);
    });
};

// Get one route
const getRouteById = (req, res) => {
    const id = req.params.id;

    Route.getRouteById(id, (err, results) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Route not found."
            });
        }

        res.json(results[0]);
    });
};

// Add a route
const createRoute = (req, res) => {
    const {
        route_code,
        origin,
        destination,
        distance,
        fare,
        status
    } = req.body;

    if (
        !route_code ||
        !origin ||
        !destination ||
        distance === undefined ||
        fare === undefined ||
        !status
    ) {
        return res.status(400).json({
            success: false,
            message: "Please complete all route fields."
        });
    }

    Route.addRoute(req.body, (err) => {
        if (err) {
            if (err.code === "ER_DUP_ENTRY") {
                return res.status(409).json({
                    success: false,
                    message: "The route code already exists."
                });
            }

            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        res.status(201).json({
            success: true,
            message: "Route added successfully."
        });
    });
};

// Update a route
const updateRoute = (req, res) => {
    const id = req.params.id;

    const {
        route_code,
        origin,
        destination,
        distance,
        fare,
        status
    } = req.body;

    if (
        !route_code ||
        !origin ||
        !destination ||
        distance === undefined ||
        fare === undefined ||
        !status
    ) {
        return res.status(400).json({
            success: false,
            message: "Please complete all route fields."
        });
    }

    Route.updateRoute(id, req.body, (err, result) => {
        if (err) {
            if (err.code === "ER_DUP_ENTRY") {
                return res.status(409).json({
                    success: false,
                    message: "The route code already exists."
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
                message: "Route not found."
            });
        }

        res.json({
            success: true,
            message: "Route updated successfully."
        });
    });
};

// Delete a route
const deleteRoute = (req, res) => {
    const id = req.params.id;

    Route.deleteRoute(id, (err, result) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Route not found."
            });
        }

        res.json({
            success: true,
            message: "Route deleted successfully."
        });
    });
};

module.exports = {
    getRoutes,
    getRouteById,
    createRoute,
    updateRoute,
    deleteRoute
};