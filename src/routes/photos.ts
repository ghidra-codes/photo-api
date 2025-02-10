/**
 * Router Template
 */
import express from "express";
import { index, show, store, update, destroy } from "../controllers/photos_controller";
import { createPhotoRules, updatePhotoRules } from "../validations/photo_validations";
import { validateRequest } from "../middlewares/validate_request";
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
 * PATCH /resources/:photoId
 *
 * Update a photo
 */
router.patch("/:photoId", updatePhotoRules, validateRequest, update);

/**
 * DELETE /resources/:resourceId
 *
 * Delete a resource
 */
router.delete("/:resourceId", destroy);

export default router;
