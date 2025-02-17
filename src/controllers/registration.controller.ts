import bcrypt from "bcrypt";
import Debug from "debug";
import { Request, Response } from "express";
import { matchedData } from "express-validator";
import { RegisterUserRequest } from "../types/user.types";
import { registerUser } from "../services/user.services";
import { handlePrismaError } from "../exceptions/prisma";

// Create a new debug instance
const debug = Debug("api-uppgift-1:registration.controller");

// Get environment variable
const SALT_ROUNDS = Number(process.env.SALT_ROUNDS) || 10;

/**
 * Register a new user
 *
 * POST /register
 */
export const register = async (req: Request, res: Response) => {
	const validatedData: RegisterUserRequest = matchedData(req);

	debug(validatedData);

	const hashed_password = await bcrypt.hash(validatedData.password, SALT_ROUNDS);

	try {
		const user = await registerUser({
			...validatedData,
			password: hashed_password,
		});

		res.status(201).send({
			status: "success",
			data: user,
		});
	} catch (err) {
		debug("Error when trying to register user: %o %O", validatedData, err);
		const { status_code, body } = handlePrismaError(err);
		res.status(status_code).send(body);
	}
};
