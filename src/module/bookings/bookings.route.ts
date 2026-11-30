import { Router } from "express";
import { bookingController } from "./bookings.controller";
import auth from "../../middleware/auth.middleware";
import verifyRole from "../../middleware/verifyRole.middleware";
import { userRole } from "../../types";

const router = Router();
//* /api/v1/bookings

router.post("/", auth, verifyRole(userRole.attendee, userRole.organizer), bookingController.createBooking);
router.get("/", auth, verifyRole(userRole.attendee, userRole.organizer), bookingController.getBooking);
router.patch("/:id/cancel", auth, verifyRole(userRole.attendee, userRole.organizer), bookingController.cancelBooking);

export const bookingRouter = router;