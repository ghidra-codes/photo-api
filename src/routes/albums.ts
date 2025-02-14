import express from "express";
import { index, show, store, update, link, unlink, destroy } from "../controllers/albums.controller";
import { validateRequest } from "../middlewares/validate.request";
import { createAlbumRules, updateAlbumRules } from "../validations/album.validations";
// import { validatePhotoIdOrIds } from "../middlewares/validate.photo.exists";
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
router.post("/", createAlbumRules, validateRequest, store);

/**
 * PATCH /albums/:albumId
 *
 * Update a album
 */
router.patch("/:albumId", updateAlbumRules, validateRequest, update);

/**
 * DELETE /albums/:albumId
 *
 * Delete a album
 */
router.delete("/:albumId", destroy);

/**
 * POST /albums/:albumId/photos
 *
 * Add a photo to a album
 */
router.post("/:albumId/photos", link);

/**
 * DELETE /albums/:albumId/photos/:photoId
 *
 * Delete a photo from a album
 */
router.delete("/:albumId/photos/:photoId", unlink);

export default router;
