import { pool } from "../../db";
import { eventType } from "./events.interface";

const createEventIntoDB = async(payload: eventType, userId:number)=>{ 
    
    const {title, description, category, date, location, total_seats,available_seats, price} = payload;
    const query = `INSERT INTO events(title, description, category, date, location, total_seats, available_seats, price, organizer_id)
    VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9)
    RETURNING *
    `;
  const result = await pool.query(query, [title, description, category, date, location, total_seats, total_seats, price, userId]);

  return result.rows[0]
};

export const eventService = {
    createEventIntoDB,
}