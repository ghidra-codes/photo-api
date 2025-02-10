/**
 * Router Template
 */
import express from "express";
import { index, show, store, update, destroy } from "../controllers/photos_controller";
import { createPhotoRules } from "../validations/photo_validations";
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
 * POST /resources
 *
 * Create a resource
 */
router.post("/", createPhotoRules, validateRequest, store);

/**
 * PATCH /resources/:resourceId
 *
 * Update a resource
 */
router.patch("/:resourceId", update);

/**
 * DELETE /resources/:resourceId
 *
 * Delete a resource
 */
router.delete("/:resourceId", destroy);

export default router;
