/**
 * Main application routes
 */
import express from "express";
import { register } from "../controllers/registration.controller";
import { registerUserRules } from "../validations/user.validations";
import { validateRequest } from "../middlewares/validate.request";
import { loginRules } from "../validations/auth.validations";
import { login, refresh } from "../controllers/auth.controller";
import { validateAccessToken } from "../middlewares/auth/jwt";
import profileRouter from "./profile";
import photosRouter from "./photos";
import albumsRouter from "./albums";

const router = express.Router();

/**
 * GET /
 */
router.get("/", (_req, res) => {
	res.send({
		message: "But first, let me take a selfie 🤳 https://www.youtube.com/watch?v=kdemFfbS5H0",
	});
});

/**
 * Resource routes
 */
router.use("/profile", validateAccessToken, profileRouter);
router.use("/photos", validateAccessToken, validateRequest, photosRouter);
router.use("/albums", validateAccessToken, validateRequest, albumsRouter);

/**
 * Register a user
 */
router.post("/register", registerUserRules, validateRequest, register);

/**
 * Login user
 */
router.post("/login", loginRules, validateRequest, login);

/**
 * Refresh user authentication
 */
router.post("/refresh", refresh);

/**
 * Catch-all route handler
 */
router.use((req, res) => {
	// Respond with 404 and a message in JSON-format
	res.status(404).send({
		status: "fail",
		data: {
			message: `Cannot ${req.method} ${req.path}`,
		},
	});
});

export default router;
