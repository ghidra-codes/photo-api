import { body } from "express-validator";

/**
 * Validation rules for the login route.
 */
export const loginRules = [
	body("email").trim().isEmail().withMessage("Email has to be a valid email address"),

	body("password").isString().withMessage("Password has to be a string"),
];
