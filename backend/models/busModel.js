const db = require("../config/db");

// Get all buses
const getAllBuses = (callback) => {
    const sql = `
        SELECT *
        FROM buses
        ORDER BY bus_id DESC
    `;

    db.query(sql, callback);
};

// Get one bus by ID
const getBusById = (id, callback) => {
    const sql = `
        SELECT *
        FROM buses
        WHERE bus_id = ?
    `;

    db.query(sql, [id], callback);
};

// Add bus
const addBus = (bus, callback) => {
    const sql = `
        INSERT INTO buses
        (
            bus_number,
            plate_number,
            capacity,
            bus_type,
            status
        )
        VALUES (?, ?, ?, ?, ?)
    `;

    const values = [
        bus.bus_number,
        bus.plate_number,
        bus.capacity,
        bus.bus_type,
        bus.status
    ];

    db.query(sql, values, callback);
};

// Update bus
const updateBus = (id, bus, callback) => {
    const sql = `
        UPDATE buses
        SET
            bus_number = ?,
            plate_number = ?,
            capacity = ?,
            bus_type = ?,
            status = ?
        WHERE bus_id = ?
    `;

    const values = [
        bus.bus_number,
        bus.plate_number,
        bus.capacity,
        bus.bus_type,
        bus.status,
        id
    ];

    db.query(sql, values, callback);
};

// Delete bus
const deleteBus = (id, callback) => {
    const sql = `
        DELETE FROM buses
        WHERE bus_id = ?
    `;

    db.query(sql, [id], callback);
};

module.exports = {
    getAllBuses,
    getBusById,
    addBus,
    updateBus,
    deleteBus
};