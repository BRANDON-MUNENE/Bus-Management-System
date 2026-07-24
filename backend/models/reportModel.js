const db = require("../config/db");

// Get main system totals
const getSummary = (callback) => {
    const sql = `
        SELECT
            (SELECT COUNT(*) FROM buses) AS total_buses,
            (SELECT COUNT(*) FROM drivers) AS total_drivers,
            (SELECT COUNT(*) FROM routes) AS total_routes,
            (SELECT COUNT(*) FROM schedules) AS total_schedules,
            (SELECT COUNT(*) FROM passengers) AS total_passengers,
            (SELECT COUNT(*) FROM bookings) AS total_bookings,
            (
                SELECT COUNT(*)
                FROM bookings
                WHERE booking_status = 'Confirmed'
            ) AS confirmed_bookings,
            (
                SELECT COUNT(*)
                FROM bookings
                WHERE payment_status = 'Paid'
            ) AS paid_bookings,
            (
                SELECT COALESCE(SUM(booking_amount), 0)
                FROM bookings
                WHERE payment_status = 'Paid'
            ) AS total_revenue
    `;

    db.query(sql, callback);
};

// Get booking status statistics
const getBookingStatusSummary = (callback) => {
    const sql = `
        SELECT
            booking_status,
            COUNT(*) AS total
        FROM bookings
        GROUP BY booking_status
        ORDER BY total DESC
    `;

    db.query(sql, callback);
};

// Get payment status statistics
const getPaymentStatusSummary = (callback) => {
    const sql = `
        SELECT
            payment_status,
            COUNT(*) AS total,
            COALESCE(SUM(booking_amount), 0) AS total_amount
        FROM bookings
        GROUP BY payment_status
        ORDER BY total DESC
    `;

    db.query(sql, callback);
};

// Get route performance
const getRoutePerformance = (callback) => {
    const sql = `
        SELECT
            r.route_id,
            r.route_code,
            r.origin,
            r.destination,
            r.fare,
            COUNT(b.booking_id) AS total_bookings,
            SUM(
                CASE
                    WHEN b.booking_status = 'Confirmed'
                    THEN 1
                    ELSE 0
                END
            ) AS confirmed_bookings,
            COALESCE(
                SUM(
                    CASE
                        WHEN b.payment_status = 'Paid'
                        THEN b.booking_amount
                        ELSE 0
                    END
                ),
                0
            ) AS total_revenue
        FROM routes r
        LEFT JOIN schedules s
            ON r.route_id = s.route_id
        LEFT JOIN bookings b
            ON s.schedule_id = b.schedule_id
        GROUP BY
            r.route_id,
            r.route_code,
            r.origin,
            r.destination,
            r.fare
        ORDER BY total_bookings DESC, r.route_code ASC
    `;

    db.query(sql, callback);
};

// Get recent bookings
const getRecentBookings = (limit, callback) => {
    const sql = `
        SELECT
            b.booking_id,
            p.full_name AS passenger_name,
            p.phone_number,
            r.route_code,
            r.origin,
            r.destination,
            s.departure_date,
            s.departure_time,
            b.seat_number,
            b.booking_amount,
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
        ORDER BY b.booking_date DESC
        LIMIT ?
    `;

    db.query(sql, [Number(limit)], callback);
};

// Get bookings within a date range
const getBookingsByDateRange = (
    startDate,
    endDate,
    callback
) => {
    const sql = `
        SELECT
            b.booking_id,
            p.full_name AS passenger_name,
            p.phone_number,
            r.route_code,
            r.origin,
            r.destination,
            s.departure_date,
            s.departure_time,
            b.seat_number,
            b.booking_amount,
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
        WHERE DATE(b.booking_date)
            BETWEEN ? AND ?
        ORDER BY b.booking_date DESC
    `;

    db.query(
        sql,
        [startDate, endDate],
        callback
    );
};

// Get revenue within a date range
const getRevenueByDateRange = (
    startDate,
    endDate,
    callback
) => {
    const sql = `
        SELECT
            COUNT(*) AS total_paid_bookings,
            COALESCE(
                SUM(booking_amount),
                0
            ) AS total_revenue
        FROM bookings
        WHERE payment_status = 'Paid'
        AND DATE(booking_date)
            BETWEEN ? AND ?
    `;

    db.query(
        sql,
        [startDate, endDate],
        callback
    );
};

module.exports = {
    getSummary,
    getBookingStatusSummary,
    getPaymentStatusSummary,
    getRoutePerformance,
    getRecentBookings,
    getBookingsByDateRange,
    getRevenueByDateRange
};