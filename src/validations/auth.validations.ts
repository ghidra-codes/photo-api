import { body } from "express-validator";

export const loginRules = [
	// email required, string, valid email, unique
	body("email").trim().isEmail().withMessage("Email has to be a valid email adress"),

	// password required, string, at least 6 chars
	body("password").isString().withMessage("Password has to be a string"),
];
