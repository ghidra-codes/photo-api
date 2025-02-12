import express from "express";
import { index, show, store, update, link, destroy } from "../controllers/albums.controller";
import { validateRequest } from "../middlewares/validate.request";
import { createAlbumRules, updateAlbumRules } from "../validations/album.validations";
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
 * PATCH /albums/:albumId/photos
 *
 * Link photo to album
 */
router.patch("/:albumId/photos", link);

/**
 * DELETE /albums/:albumId
 *
 * Delete a album
 */
router.delete("/:albumId", destroy);

export default router;
