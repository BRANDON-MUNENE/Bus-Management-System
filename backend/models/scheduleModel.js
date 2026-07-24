const db = require("../config/db");

// Get all schedules
const getAllSchedules = (callback) => {
    const sql = `
        SELECT
            s.schedule_id,
            s.bus_id,
            s.driver_id,
            s.route_id,
            b.bus_number,
            b.plate_number,
            d.full_name AS driver_name,
            r.route_code,
            r.origin,
            r.destination,
            s.departure_date,
            s.departure_time,
            s.arrival_time,
            s.status
        FROM schedules s
        JOIN buses b
            ON s.bus_id = b.bus_id
        JOIN drivers d
            ON s.driver_id = d.driver_id
        JOIN routes r
            ON s.route_id = r.route_id
        ORDER BY
            s.departure_date DESC,
            s.departure_time DESC
    `;

    db.query(sql, callback);
};

// Get one schedule
const getScheduleById = (id, callback) => {
    const sql = `
        SELECT
            schedule_id,
            bus_id,
            driver_id,
            route_id,
            departure_date,
            departure_time,
            arrival_time,
            status
        FROM schedules
        WHERE schedule_id = ?
    `;

    db.query(sql, [id], callback);
};

// Add schedule
const addSchedule = (schedule, callback) => {
    const sql = `
        INSERT INTO schedules
        (
            bus_id,
            driver_id,
            route_id,
            departure_date,
            departure_time,
            arrival_time,
            status
        )
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    const values = [
        schedule.bus_id,
        schedule.driver_id,
        schedule.route_id,
        schedule.departure_date,
        schedule.departure_time,
        schedule.arrival_time,
        schedule.status
    ];

    db.query(sql, values, callback);
};

// Update schedule
const updateSchedule = (id, schedule, callback) => {
    const sql = `
        UPDATE schedules
        SET
            bus_id = ?,
            driver_id = ?,
            route_id = ?,
            departure_date = ?,
            departure_time = ?,
            arrival_time = ?,
            status = ?
        WHERE schedule_id = ?
    `;

    const values = [
        schedule.bus_id,
        schedule.driver_id,
        schedule.route_id,
        schedule.departure_date,
        schedule.departure_time,
        schedule.arrival_time,
        schedule.status,
        id
    ];

    db.query(sql, values, callback);
};

// Delete schedule
const deleteSchedule = (id, callback) => {
    const sql = `
        DELETE FROM schedules
        WHERE schedule_id = ?
    `;

    db.query(sql, [id], callback);
};

module.exports = {
    getAllSchedules,
    getScheduleById,
    addSchedule,
    updateSchedule,
    deleteSchedule
};