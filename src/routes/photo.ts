import express from "express";
import { index, show, store, update, destroy } from "../controllers/photo.controller";
import { createPhotoRules, updatePhotoRules } from "../validations/photo.validations";
import { validateRequest } from "../middlewares/validate.request";
import { validateNonEmptyBody } from "../middlewares/validate.body";
import { UpdatePhotoRequest } from "../types/photo.types";

/**
 * Router for handling user photo-related requests.
 */
const router = express.Router();

/**
 * GET /photos
 *
 * Get all photos
 */
router.get("/", index);

/**
 * GET /photos/:photoId
 *
 * Get a single photo
 */
router.get("/:photoId", show);

/**
 * POST /photo
 *
 * Create a photo
 */
router.post("/", createPhotoRules, validateRequest, store);

/**
 * PATCH /photos/:photoId
 *
 * Update a photo
 */
router.patch("/:photoId", validateNonEmptyBody<UpdatePhotoRequest>, updatePhotoRules, validateRequest, update);

/**
 * DELETE /photos/:photoId
 *
 * Delete a photo
 */
router.delete("/:photoId", destroy);

export default router;
