import { body } from "express-validator";
import { isEmailAvailable } from "./custom.validations";

/**
 * Validation rules for user registration.
 */
export const registerUserRules = [
	body("first_name")
		.isString()
		.withMessage("First name has to be a string")
		.bail()
		.trim()
		.isLength({ min: 3, max: 191 })
		.withMessage("First name has to be 3-191 chars"),

	body("last_name")
		.isString()
		.withMessage("Last name has to be a string")
		.bail()
		.trim()
		.isLength({ min: 3, max: 191 })
		.withMessage("Last name has to be 3-191 chars"),

	body("email")
		.trim()
		.isEmail()
		.withMessage("Email has to be a valid email address")
		.bail()
		.custom(isEmailAvailable)
		.withMessage("Email already exists"),

	body("password")
		.isString()
		.withMessage("Password has to be a string")
		.bail()
		.isLength({ min: 6 })
		.withMessage("Password has to be at least 6 chars")
		.bail()
		.matches(/^\S*$/)
		.withMessage("Password cannot contain spaces"),
];

/**
 * Validation rules for updating a user profile.
 */
export const updateUserRules = [
	body().notEmpty().withMessage("Request body cannot be empty"),

	body("first_name")
		.optional()
		.isString()
		.withMessage("First name has to be a string")
		.bail()
		.trim()
		.isLength({ min: 3, max: 191 })
		.withMessage("First name has to be 3-191 chars"),

	body("last_name")
		.optional()
		.isString()
		.withMessage("Last name has to be a string")
		.bail()
		.trim()
		.isLength({ min: 3, max: 191 })
		.withMessage("Last name has to be 3-191 chars"),

	body("email")
		.optional()
		.trim()
		.isEmail()
		.withMessage("Email has to be a valid email address")
		.bail()
		.custom(isEmailAvailable)
		.withMessage("Email already exists"),

	body("password")
		.optional()
		.isString()
		.withMessage("Password has to be a string")
		.bail()
		.isLength({ min: 6 })
		.withMessage("Password has to be at least 6 chars")
		.bail()
		.matches(/^\S*$/)
		.withMessage("Password cannot contain spaces"),
];
