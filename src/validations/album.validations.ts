import { body } from "express-validator";

/**
 * Validation rules for creating and updating a album.
 */
export const AlbumRules = [
	body("title")
		.isString()
		.withMessage("Title has to be a string")
		.bail()
		.trim()
		.isLength({ min: 3, max: 191 })
		.withMessage("Title must be between 3 and 191 characters"),
];
