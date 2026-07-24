const db = require("../config/db");

// Get all bookings
const getAllBookings = (callback) => {
    const sql = `
        SELECT
            b.booking_id,
            b.passenger_id,
            b.schedule_id,
            p.full_name AS passenger_name,
            p.phone_number,
            s.departure_date,
            s.departure_time,
            r.route_code,
            r.origin,
            r.destination,
            b.seat_number,
            b.booking_status,
            b.payment_status,
            b.booking_date
        FROM bookings b
        JOIN passengers p
            ON b.passenger_id = p.passenger_id
        JOIN schedules s
            ON b.schedule_id = s.schedule_id
        JOIN routes r
            ON s.route_id = r.route_id
        ORDER BY b.booking_id DESC
    `;

    db.query(sql, callback);
};

// Get one booking
const getBookingById = (bookingId, callback) => {
    const sql = `
        SELECT
            booking_id,
            passenger_id,
            schedule_id,
            seat_number,
            booking_status,
            payment_status,
            booking_date
        FROM bookings
        WHERE booking_id = ?
    `;

    db.query(sql, [bookingId], callback);
};

// Add booking
const addBooking = (bookingData, callback) => {
    const {
        passenger_id,
        schedule_id,
        seat_number,
        booking_status,
        payment_status
    } = bookingData;

    const sql = `
        INSERT INTO bookings
        (
            passenger_id,
            schedule_id,
            seat_number,
            booking_status,
            payment_status
        )
        VALUES (?, ?, ?, ?, ?)
    `;

    const values = [
        passenger_id,
        schedule_id,
        seat_number,
        booking_status,
        payment_status
    ];

    db.query(sql, values, callback);
};

// Update booking
const updateBooking = (
    bookingId,
    bookingData,
    callback
) => {
    const {
        passenger_id,
        schedule_id,
        seat_number,
        booking_status,
        payment_status
    } = bookingData;

    const sql = `
        UPDATE bookings
        SET
            passenger_id = ?,
            schedule_id = ?,
            seat_number = ?,
            booking_status = ?,
            payment_status = ?
        WHERE booking_id = ?
    `;

    const values = [
        passenger_id,
        schedule_id,
        seat_number,
        booking_status,
        payment_status,
        bookingId
    ];

    db.query(sql, values, callback);
};

// Delete booking
const deleteBooking = (bookingId, callback) => {
    const sql = `
        DELETE FROM bookings
        WHERE booking_id = ?
    `;

    db.query(sql, [bookingId], callback);
};

module.exports = {
    getAllBookings,
    getBookingById,
    addBooking,
    updateBooking,
    deleteBooking
};