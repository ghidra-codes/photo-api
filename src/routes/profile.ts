import express from "express";
import { updateUserRules } from "../validations/user.validations";
import { validateRequest } from "../middlewares/validate.request";
import { getProfile, updateProfile } from "../controllers/profile.controller";
import { validateNonEmptyBody } from "../middlewares/validate.body";
import { UpdateUserRequest } from "../types/user.types";

const router = express.Router();

/**
 * GET /profile
 *
 * Get a user profile
 */
router.get("/", getProfile);

/**
 * PATCH /profile
 *
 * Update user profile
 */
router.patch("/", validateNonEmptyBody<UpdateUserRequest>, updateUserRules, validateRequest, updateProfile);

export default router;
