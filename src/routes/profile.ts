import express from "express";
import { updateUserRules } from "../validations/user.validations";
import { validateRequest } from "../middlewares/validate.request";
import { getProfile, updateProfile } from "../controllers/profile.controller";

const router = express.Router();

/**
 * Get user profile
 */
router.get("/", getProfile);

/**
 * Update user profile
 */
router.patch("/", updateUserRules, validateRequest, updateProfile);

export default router;
