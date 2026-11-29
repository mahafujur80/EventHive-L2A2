import { Router } from "express";
import { eventController } from "./events.controller";
import auth from "../../middleware/auth.middleware";
import verifyRole from "../../middleware/verifyRole.middleware";
import { userRole } from "../../types";

const router = Router();
//* api/v1/events

router.post("/", auth, verifyRole(userRole.organizer), eventController.createEvent )
router.get("/", eventController.getAllEvent)
router.get("/:id", eventController.getSingleEvent)
router.patch("/:id",auth, verifyRole(userRole.organizer), eventController.updateEvent)

export const eventsRouter = router;