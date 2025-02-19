import express from "express";
import { updateUserRules } from "../validations/user.validations";
import { validateRequest } from "../middlewares/validate.request";
import { getProfile, updateProfile } from "../controllers/profile.controller";

/**
 * Router for handling user profile-related requests.
 */
const router = express.Router();

/**
 * GET /profile
 *
 * Get profile
 */
router.get("/", getProfile);

/**
 * PATCH /profile
 *
 * Update profile
 */
router.patch("/", updateUserRules, validateRequest, updateProfile);

export default router;
