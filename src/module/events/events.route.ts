import { Router } from "express";
import { eventController } from "./events.controller";
import auth from "../../middleware/auth.middleware";

const router = Router();
//* api/v1/events

router.post("/", auth, eventController.createEvent )

export const eventsRouter = router;