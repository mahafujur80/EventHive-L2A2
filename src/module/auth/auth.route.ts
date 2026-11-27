import { Router } from "express";
import { authController } from "./auth.controller";
import auth from "../../middleware/auth.middleware";

const router = Router();
// api/v1/auth 
router.post("/signup", authController.createUser );
router.post("/login", authController.logInUser)
export const authRouter = router;