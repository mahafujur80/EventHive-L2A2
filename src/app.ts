import express, { Application, Request, Response } from "express";
import cors from "cors";
import { authRouter } from "./module/auth/auth.route";
import { eventsRouter } from "./module/events/events.route";
import globalErrorHandler from "./middleware/globalErrorHandler";
import { bookingRouter } from "./module/bookings/bookings.route";
import logger from "./middleware/logger";


const app:Application = express();

app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({extended: true}));
app.use(cors({origin: "*"}));
app.use(logger)


// routes
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/events", eventsRouter);
app.use("/api/v1/bookings", bookingRouter)


app.get("/", (req:Request, res:Response)=>{
    res.status(200).json({
        success: true,
        message: "your server is running..",
        author: "munna",
    })
})

app.use(globalErrorHandler);
export default app;