import { body } from "express-validator";

export const createPhotoRules = [
	body("title")
		.isString()
		.withMessage("Title has to be a string")
		.bail()
		.trim()
		.isLength({ min: 3, max: 191 })
		.withMessage("Title must be between 3 and 191 characters"),

	body("url")
		.isString()
		.withMessage("URL has to be a string")
		.bail()
		.trim()
		.isURL()
		.withMessage("URL must be a valid URL"),

	body("comment")
		.optional()
		.isString()
		.withMessage("Comment has to be a string")
		.bail()
		.trim()
		.isLength({ min: 3, max: 191 })
		.withMessage("Comment must be between 3 and 191 characters"),
];

export const updatePhotoRules = [
	body("title")
		.optional()
		.isString()
		.withMessage("Title has to be a string")
		.bail()
		.trim()
		.isLength({ min: 3, max: 191 })
		.withMessage("Title must be between 3 and 191 characters"),

	body("url")
		.optional()
		.isString()
		.withMessage("URL has to be a string")
		.bail()
		.trim()
		.isURL()
		.withMessage("URL must be a valid URL"),

	body("comment")
		.optional()
		.isString()
		.withMessage("Comment has to be a string")
		.bail()
		.trim()
		.isLength({ min: 3, max: 191 })
		.withMessage("Comment must be between 3 and 191 characters"),
];
