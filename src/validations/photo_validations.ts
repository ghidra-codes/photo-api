import { body } from "express-validator";

export const createPhotoRules = [
	body("title")
		.isString()
		.withMessage("title has to be a string")
		.bail()
		.trim()
		.isLength({ min: 3, max: 191 })
		.withMessage("title must be between 3 and 191 characters"),

	body("url").isURL().withMessage("url must be a valid URL").bail().isString().withMessage("url has to be a string"),

	body("comment")
		.optional()
		.isString()
		.withMessage("comment has to be a string")
		.bail()
		.trim()
		.isLength({ min: 1, max: 191 })
		.withMessage("comment must be between 1 and 191 characters"),

	body("albumId").optional().isInt({ min: 1 }).withMessage("has to be a positive integer"),
];
