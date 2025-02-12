import { body } from "express-validator";

export const createAlbumRules = [
	body("title")
		.isString()
		.withMessage("title has to be a string")
		.bail()
		.trim()
		.isLength({ min: 3, max: 191 })
		.withMessage("title must be between 3 and 191 characters"),
];

export const updateAlbumRules = [
	body("title")
		.optional()
		.isString()
		.withMessage("title has to be a string")
		.bail()
		.trim()
		.isLength({ min: 3, max: 191 })
		.withMessage("title must be between 3 and 191 characters"),
];
