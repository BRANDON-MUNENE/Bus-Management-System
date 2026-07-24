const db = require("../config/db");

// Get all passengers
const getAllPassengers = (callback) => {
    const sql = `
        SELECT
            passenger_id,
            full_name,
            phone_number,
            email,
            id_number,
            gender,
            created_at
        FROM passengers
        ORDER BY passenger_id DESC
    `;

    db.query(sql, callback);
};

// Get one passenger
const getPassengerById = (passengerId, callback) => {
    const sql = `
        SELECT
            passenger_id,
            full_name,
            phone_number,
            email,
            id_number,
            gender,
            created_at
        FROM passengers
        WHERE passenger_id = ?
    `;

    db.query(sql, [passengerId], callback);
};

// Add passenger
const addPassenger = (passengerData, callback) => {
    const {
        full_name,
        phone_number,
        email,
        id_number,
        gender
    } = passengerData;

    const sql = `
        INSERT INTO passengers
        (
            full_name,
            phone_number,
            email,
            id_number,
            gender
        )
        VALUES (?, ?, ?, ?, ?)
    `;

    const values = [
        full_name,
        phone_number,
        email || null,
        id_number,
        gender
    ];

    db.query(sql, values, callback);
};

// Update passenger
const updatePassenger = (
    passengerId,
    passengerData,
    callback
) => {
    const {
        full_name,
        phone_number,
        email,
        id_number,
        gender
    } = passengerData;

    const sql = `
        UPDATE passengers
        SET
            full_name = ?,
            phone_number = ?,
            email = ?,
            id_number = ?,
            gender = ?
        WHERE passenger_id = ?
    `;

    const values = [
        full_name,
        phone_number,
        email || null,
        id_number,
        gender,
        passengerId
    ];

    db.query(sql, values, callback);
};

// Delete passenger
const deletePassenger = (passengerId, callback) => {
    const sql = `
        DELETE FROM passengers
        WHERE passenger_id = ?
    `;

    db.query(sql, [passengerId], callback);
};

module.exports = {
    getAllPassengers,
    getPassengerById,
    addPassenger,
    updatePassenger,
    deletePassenger
};