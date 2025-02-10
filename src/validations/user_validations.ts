import { body } from "express-validator";
import { getUserByEmail } from "../services/user_services";

const validateEmailDoesNotExist = async (value: string) => {
	// get user by email
	const user = await getUserByEmail(value);

	if (user) {
		// fail the validation if user already exists
		throw new Error("Email already exists");
	}
};

export const registerUserRules = [
	body("first_name")
		.isString()
		.withMessage("first name has to be a string")
		.bail()
		.trim()
		.isLength({ min: 3, max: 191 })
		.withMessage("name has to be 3-191 chars"),

	body("last_name")
		.isString()
		.withMessage("first name has to be a string")
		.bail()
		.trim()
		.isLength({ min: 3, max: 191 })
		.withMessage("name has to be 3-191 chars"),

	body("email").trim().isEmail().withMessage("email has to be a valid email"),

	body("password").isString().withMessage("password has to be a string").isLength({ min: 6 }).withMessage("password has to be at least 6 chars"),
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

	body("email").optional().trim().isEmail().withMessage("email has to be a valid email (duh)").bail().custom(validateEmailDoesNotExist),

	body("password").optional().isString().withMessage("password has to be a string").isLength({ min: 6 }).withMessage("password has to be at least 6 chars"),
];
