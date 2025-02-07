/**
 * Main application routes
 */
import express from "express";
import resourceRouter from "./_router";
import { extractAndValidateAuthHeader } from "../helpers/auth_helper";
import { register } from "../controllers/auth_controller";
import { registerUserRules } from "../validations/user_validations";
import { validateRequest } from "../middlewares/validate_request";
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
 * Register a user
 */
router.post("/register", registerUserRules, validateRequest, register);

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
