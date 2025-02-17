import { body } from "express-validator";

export const createAlbumRules = [
	body("title")
		.isString()
		.withMessage("Title has to be a string")
		.bail()
		.trim()
		.isLength({ min: 3, max: 191 })
		.withMessage("Title must be between 3 and 191 characters"),
];

export const updateAlbumRules = [
	body("title")
		.optional()
		.isString()
		.withMessage("Title has to be a string")
		.bail()
		.trim()
		.isLength({ min: 3, max: 191 })
		.withMessage("Title must be between 3 and 191 characters"),
];
