const db = require("../config/db");

// Get all drivers
const getAllDrivers = (callback) => {
    const sql = `
        SELECT *
        FROM drivers
        ORDER BY driver_id DESC
    `;

    db.query(sql, callback);
};

// Get one driver by ID
const getDriverById = (id, callback) => {
    const sql = `
        SELECT *
        FROM drivers
        WHERE driver_id = ?
    `;

    db.query(sql, [id], callback);
};

// Add driver
const addDriver = (driver, callback) => {
    const sql = `
        INSERT INTO drivers
        (
            full_name,
            phone,
            license_number,
            experience,
            status
        )
        VALUES (?, ?, ?, ?, ?)
    `;

    const values = [
        driver.full_name,
        driver.phone,
        driver.license_number,
        driver.experience,
        driver.status
    ];

    db.query(sql, values, callback);
};

// Update driver
const updateDriver = (id, driver, callback) => {
    const sql = `
        UPDATE drivers
        SET
            full_name = ?,
            phone = ?,
            license_number = ?,
            experience = ?,
            status = ?
        WHERE driver_id = ?
    `;

    const values = [
        driver.full_name,
        driver.phone,
        driver.license_number,
        driver.experience,
        driver.status,
        id
    ];

    db.query(sql, values, callback);
};

// Delete driver
const deleteDriver = (id, callback) => {
    const sql = `
        DELETE FROM drivers
        WHERE driver_id = ?
    `;

    db.query(sql, [id], callback);
};

module.exports = {
    getAllDrivers,
    getDriverById,
    addDriver,
    updateDriver,
    deleteDriver
};