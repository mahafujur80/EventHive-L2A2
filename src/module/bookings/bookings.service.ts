import { pool } from "../../db";
import AppError from "../../utils/AppError";
import  { BookingType } from "./bookings.interface";

const createBookingIntoDB = async (payload: BookingType, userId: number) => {
  try {
    const { event_id, tickets_booked } = payload;
    const event = await pool.query(`SELECT * FROM events WHERE id=$1`, [
      event_id,
    ]);

    if (event.rowCount === 0) {
      throw new AppError(404, "Event not found");
    }
    if (userId === event.rows[0].organizer_id) {
      throw new AppError(403, "organizers cannot book their own events");
    }
    if (new Date() > new Date(event.rows[0].date)) {
      throw new AppError(400, "This event has already passed"); // bad request
    }
    if (tickets_booked > event.rows[0].available_seats) {
      throw new AppError(400, "insufficient seats");
    }

    const totalPrice = Number(event.rows[0].price) * tickets_booked;
    const availableSeats = event.rows[0].available_seats - tickets_booked;

    const query = `
     INSERT INTO bookings(event_id, attendee_id, tickets_booked, total_price)
     VALUES ($1, $2, $3, $4)
     RETURNING *
     `;
    const result = await pool.query(query, [
      event_id,
      userId,
      tickets_booked,
      totalPrice,
    ]);

    if (result.rowCount !== 0) {
      await pool.query(
        `UPDATE events SET available_seats = $1 WHERE id=$2 RETURNING *`,
        [availableSeats, event_id],
      );
    }

    return result.rows[0];
  } catch (error) {
    throw error;
  }
};

const getMyEventFromDB = async (userId: number) => {
  const query = `SELECT 
                 b.id,
                 json_build_object(
                 'id', e.id,
                 'title', e.title,
                 'date', e.date,
                 'location', e.location) event,
                 b.tickets_booked,
                 b.total_price,
                 b.status,
                 b.created_at
                  FROM bookings b 
                  JOIN events e ON b.event_id = e.id
                  WHERE b.attendee_id = $1
                  ORDER BY b.created_at
                  `;
  const result = await pool.query(query, [userId]);

  if (result.rowCount === 0) {
    throw new AppError(404, "Booking Not Found!!");
  }

  return result.rows;
};

const cancelBookingIntoDB = async (bookingId: number, userId: number) => {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    
    const booking = await client.query(`SELECT * FROM bookings WHERE id=$1`, [
      bookingId,
    ]);
    console.log(booking.rowCount, "from cancel booking in")
  
    if (booking.rowCount === 0) {
      throw new AppError(404, "Booking Not Found!");
    }
    if (userId !== booking.rows[0].attendee_id) {
      throw new AppError(403, "Forbidden");
    }

    if (new Date() > new Date(booking.rows[0].date)) {
      throw new AppError(
        400,
        "booking cannot be cancelled after the event time has gone!",
      );
    }

    if (booking.rows[0].status === "cancelled") {
      throw new AppError(409, "The request could not be completed");
    }
    const setAvailableSeats = booking.rows[0].tickets_booked; //* total cancel seat

    //? this is main

    const result = await client.query(
      `UPDATE bookings SET status='cancelled' WHERE id=$1 RETURNING * `,
      [bookingId],
    );

    await client.query(
      `UPDATE events SET available_seats = available_seats + $1 WHERE id=$2`,
      [setAvailableSeats, booking.rows[0].event_id],
    );

    // sob thik hole commit korbe
    await client.query("COMMIT");

    return result.rows[0];
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};

export const bookingService = {
  createBookingIntoDB,
  getMyEventFromDB,
  cancelBookingIntoDB,
};
