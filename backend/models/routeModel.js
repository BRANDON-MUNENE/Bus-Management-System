const db = require("../config/db");

// Get all routes
const getAllRoutes = (callback) => {
    const sql = `
        SELECT *
        FROM routes
        ORDER BY route_id DESC
    `;

    db.query(sql, callback);
};

// Get one route
const getRouteById = (id, callback) => {
    const sql = `
        SELECT *
        FROM routes
        WHERE route_id = ?
    `;

    db.query(sql, [id], callback);
};

// Add a route
const addRoute = (route, callback) => {
    const sql = `
        INSERT INTO routes
        (
            route_code,
            origin,
            destination,
            distance,
            fare,
            status
        )
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    const values = [
        route.route_code,
        route.origin,
        route.destination,
        route.distance,
        route.fare,
        route.status
    ];

    db.query(sql, values, callback);
};

// Update a route
const updateRoute = (id, route, callback) => {
    const sql = `
        UPDATE routes
        SET
            route_code = ?,
            origin = ?,
            destination = ?,
            distance = ?,
            fare = ?,
            status = ?
        WHERE route_id = ?
    `;

    const values = [
        route.route_code,
        route.origin,
        route.destination,
        route.distance,
        route.fare,
        route.status,
        id
    ];

    db.query(sql, values, callback);
};

// Delete a route
const deleteRoute = (id, callback) => {
    const sql = `
        DELETE FROM routes
        WHERE route_id = ?
    `;

    db.query(sql, [id], callback);
};

module.exports = {
    getAllRoutes,
    getRouteById,
    addRoute,
    updateRoute,
    deleteRoute
};