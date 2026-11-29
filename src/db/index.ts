import { Pool } from "pg";
import config from "../config";

export const pool = new Pool({
    connectionString:config.connectionString
});

export const initDB = async()=>{
    try {
        await pool.query(`
            CREATE TABLE IF NOT EXISTS users (
            id SERIAL PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            email VARCHAR(100) UNIQUE NOT NULL,
            password VARCHAR(100) NOT NULL,
            role VARCHAR(50) NOT NULL DEFAULT 'attendee' CHECK ( role IN ('attendee', 'organizer')),
            created_at TIMESTAMP DEFAULT NOW(),
            updated_at TIMESTAMP DEFAULT NOW()
            )`);

            await pool.query(`
                CREATE TABLE IF NOT EXISTS events(
                id SERIAL PRIMARY KEY,
                title TEXT NOT NULL,
                description TEXT NOT NULL,
                category VARCHAR(100) NOT NULL,
                date DATE NOT NULL,
                location VARCHAR(100) NOT NULL,
                total_seats INT NOT NULL CHECK( total_seats > 0),
                available_seats INT CHECK(  available_seats >= 0 AND  available_seats <= total_seats ),
                price NUMERIC(10, 2) NOT NULL CHECK (price >= 0),
                organizer_id INT REFERENCES users(id),
                created_at TIMESTAMP DEFAULT NOW(),
                updated_at TIMESTAMP DEFAULT NOW()
                )
                `)
      
            await pool.query(`
                CREATE TABLE IF NOT EXISTS bookings(
                id SERIAL PRIMARY KEY,
                event_id INT NOT NULL REFERENCES events(id) ON DELETE CASCADE,
                attendee_id INT NOT NULL REFERENCES users(id),
                tickets_booked INT NOT NULL CHECK( tickets_booked > 0),
                total_price NUMERIC(10, 2) NOT NULL,
                status VARCHAR(50) NOT NULL DEFAULT 'confirmed',
                created_at TIMESTAMP DEFAULT NOW(),
                updated_at TIMESTAMP DEFAULT NOW()
                )
                `)


            console.log("Database initialized successfully");
    }catch (error) {
        console.error("Error initializing database:", error);
    };
};