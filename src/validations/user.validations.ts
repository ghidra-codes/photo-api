import { body } from "express-validator";
import { isEmailAvailable } from "./custom.validations";

export const registerUserRules = [
	body("first_name")
		.isString()
		.withMessage("First name has to be a string")
		.bail()
		.trim()
		.isLength({ min: 3, max: 191 })
		.withMessage("Name has to be 3-191 chars"),

	body("last_name")
		.isString()
		.withMessage("First name has to be a string")
		.bail()
		.trim()
		.isLength({ min: 3, max: 191 })
		.withMessage("Name has to be 3-191 chars"),

	body("email")
		.trim()
		.isEmail()
		.withMessage("Email has to be a valid email adress")
		.bail()
		.custom(isEmailAvailable)
		.withMessage("Email already exists"),

	body("password")
		.isString()
		.withMessage("password has to be a string")
		.bail()
		.isLength({ min: 6 })
		.withMessage("password has to be at least 6 chars"),
];

export const updateUserRules = [
	body("first_name")
		.optional()
		.isString()
		.withMessage("name has to be a string")
		.bail()
		.trim()
		.isLength({ min: 3, max: 191 })
		.withMessage("name has to be 3-191 chars"),

	body("last_name")
		.optional()
		.isString()
		.withMessage("name has to be a string")
		.bail()
		.trim()
		.isLength({ min: 3, max: 191 })
		.withMessage("name has to be 3-191 chars"),

	body("email")
		.optional()
		.trim()
		.isEmail()
		.withMessage("Email has to be a valid email adress")
		.bail()
		.custom(isEmailAvailable)
		.withMessage("Email already exists"),

	body("password")
		.optional()
		.isString()
		.withMessage("password has to be a string")
		.bail()
		.isLength({ min: 6 })
		.withMessage("password has to be at least 6 chars"),
];
