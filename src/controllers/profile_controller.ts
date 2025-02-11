import bcrypt from "bcrypt";
import Debug from "debug";
import { Request, Response } from "express";
import { UpdateUser } from "../types/user.types";
import { matchedData } from "express-validator";
import { getUserById, updateUser } from "../services/user_services";
import { handlePrismaError } from "../exceptions/prisma";

// Create a new debug instance
const debug = Debug("prisma-books:profile_controller");

// Get environment variable
const SALT_ROUNDS = Number(process.env.SALT_ROUNDS) || 10;

/**
 * Get a user profile
 *
 * GET /profile
 */
export const getProfile = async (req: Request, res: Response) => {
	if (!req.user) {
		throw new Error("Trying to access authenticated user but none exists. Did you remove authentication from this route? 🤬🤬🤬");
	}

	const user = await getUserById(req.user.id);

	if (!user) {
		res.status(404).send({
			status: "fail",
			data: { message: "User not found" },
		});
		return;
	}

	res.send({
		status: "success",
		data: {
			id: user.id,
			email: user.email,
			first_name: user.first_name,
			last_name: user.last_name,
		},
	});
};

/**
 * Update a user profile
 *
 * PATCH /profile
 */
export const updateProfile = async (req: Request, res: Response) => {
	if (!req.user) {
		throw new Error("Trying to access authenticated user but none exists. Did you remove authentication from this route? 🤬🤬🤬");
	}

	const userId = req.user.id;

	const validatedData: UpdateUser = matchedData(req);

	if (validatedData.password) {
		validatedData.password = await bcrypt.hash(validatedData.password, SALT_ROUNDS);
	}

	try {
		const user = await updateUser(userId, validatedData);

		res.send({
			status: "success",
			data: user,
		});
	} catch (err) {
		debug("Error when trying to update authenticated user %d: %O", userId, err);
		const { status_code, body } = handlePrismaError(err);
		res.status(status_code).send(body);
	}
};
