import express from "express";
import { registerController, verifyOTP, loginController, logoutController, getCurrentUser } from "../controllers/auth.controller.js";
import { isAuthenticated } from "../middlewares/auth.middleware.js";


let router = express.Router();

router.post("/register", registerController);
router.post("/verify-otp", verifyOTP);
router.post("/login", loginController);
router.post("/logout", logoutController);
router.get("/me",isAuthenticated,getCurrentUser);

export default router;