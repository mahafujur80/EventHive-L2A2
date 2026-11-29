import { pool } from "../../db";
import AppError from "../../utils/AppError";
import { eventType } from "./events.interface";

const createEventIntoDB = async (payload: eventType, userId: number) => {
  const { title, description, category, date, location, total_seats, price } =
    payload;
  const query = `INSERT INTO events(title, description, category, date, location, total_seats, available_seats, price, organizer_id)
    VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9)
    RETURNING *
    `;
  const result = await pool.query(query, [
    title,
    description,
    category,
    date,
    location,
    total_seats,
    total_seats,
    price,
    userId,
  ]);

  return result.rows[0];
};

const getAllEventFromDB = async (search: string) => {
  const result = await pool.query(
    `
    SELECT * FROM events WHERE (
    $1:: text IS NULL
    OR title ILIKE '%' || $1 || '%'
    OR description ILIKE '%' || $1 || '%'
    ) ORDER BY created_at DESC
    `,
    [search ?? null],
  );

  return result;
};

const getSingleEventFromDB = async (id: number) => {
  const event = await pool.query(`SELECT * FROM events  WHERE id=$1`, [id]);

  if (event.rows.length === 0) {
    throw new Error("invalid id");
  }

  const organizer = await pool.query(`SELECT * FROM users WHERE id=$1`, [
    event.rows[0].organizer_id,
  ]);

  event.rows[0].organizer = {
    id: organizer.rows[0].id,
    name: organizer.rows[0].name,
    email: organizer.rows[0].email,
  };

  return event.rows[0];
};

const updateEventIntoDB = async (payload: Partial<eventType>, id: number, userId:number) => {
  const event = await pool.query(`SELECT * FROM events WHERE id=$1`, [id]);
  if (event.rowCount === 0) {
    throw new AppError(404,"Event not found");
  };

  if(userId !== event.rows[0].organizer_id){
   throw new AppError(403,"You are not authorized to update this event")
  };
  const { title, description, category, date, location, total_seats, price } = payload;

  let availableSeat: number | null = null

  if(total_seats !== undefined){
    const soldSeats = await pool.query(`SELECT COALESCE(SUM(tickets_booked)) AS sold FROM bookings WHERE event_id=$1 AND status = 'confirmed'`,[id])

    const sold = Number(soldSeats.rows[0].sold)

    availableSeat = total_seats - sold;
  };
  
  
  
  const query = `UPDATE events SET 
  title = COALESCE($1, title),
  description = COALESCE($2, description),
  category = COALESCE($3, category),
  date = COALESCE($4, date),
  location = COALESCE($5, location),
  total_seats = COALESCE($6, total_seats),
  price = COALESCE($7, price),
  available_seats = COALESCE($8, available_seats),
  updated_at = NOW()

  WHERE id = $9
  RETURNING *
   `;

  const result = await pool.query(query, [title ?? null, description ?? null, category ?? null, date ?? null, location ?? null, total_seats ?? null, price ?? null, availableSeat, id]);
   
  return result.rows[0];
};

const deleteEventFromDB = async(id:number, userId:number)=>{

  const event = await pool.query(`SELECT * FROM events WHERE id=$1`, [id]);
  const confirmed = await pool.query(`SELECT * FROM bookings WHERE event_id=$1 AND status = 'confirmed'`,[id]);

  if(event.rowCount === 0){
    throw new AppError(404, "event not found !")
  }

  if(event.rows[0].organizer_id !== userId){
    throw new AppError(400, "organizers cannot delete others event")
  };

  if(confirmed.rowCount !== 0){
    throw new AppError(400, "you cannot delete your event with confirmed booking")
  };

  const result = await pool.query(`DELETE FROM events WHERE id=$1 RETURNING *`,[id]);

  return result
};

export const eventService = {
  createEventIntoDB,
  getAllEventFromDB,
  getSingleEventFromDB,
  updateEventIntoDB,
  deleteEventFromDB
};
