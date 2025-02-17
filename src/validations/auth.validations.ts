import { body } from "express-validator";

export const loginRules = [
	body("email").trim().isEmail().withMessage("Email has to be a valid email adress"),

	body("password").isString().withMessage("Password has to be a string"),
];
