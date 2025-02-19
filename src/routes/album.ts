import express from "express";
import { index, show, store, update, destroy } from "../controllers/album.controller";
import { validateRequest } from "../middlewares/validate.request";
import { AlbumRules, LinkRequestRules } from "../validations/album.validations";
import { link, unlink } from "../controllers/album-photo.controller";

/**
 * Router for handling user album-related requests.
 */
const router = express.Router();

/**
 * GET /albums
 *
 * Get all albums
 */
router.get("/", index);

/**
 * GET /albums/:albumId
 *
 * Get a single album
 */
router.get("/:albumId", show);

/**
 * POST /albums
 *
 * Create a album
 */
router.post("/", AlbumRules, validateRequest, store);

/**
 * PATCH /albums/:albumId
 *
 * Update a album
 */
router.patch("/:albumId", AlbumRules, validateRequest, update);

/**
 * DELETE /albums/:albumId
 *
 * Delete a album
 */
router.delete("/:albumId", destroy);

/**
 * POST /albums/:albumId/photos
 *
 * Add photo(s) to a album
 */
router.post("/:albumId/photos", LinkRequestRules, link);

/**
 * DELETE /albums/:albumId/photos/:photoId
 *
 * Delete a photo from a album
 */
router.delete("/:albumId/photos/:photoId", unlink);

export default router;
