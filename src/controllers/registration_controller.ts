import bcrypt from "bcrypt";
import Debug from "debug";
import { Request, Response } from "express";
import { matchedData } from "express-validator";
import { RegisterUser } from "../types/user.types";
import { registerUser } from "../services/user_services";
import { handlePrismaError } from "../exceptions/prisma";

const debug = Debug("api-uppgift-1:registration_controller");

const SALT_ROUNDS = Number(process.env.SALT_ROUNDS) || 10;

export const register = async (req: Request, res: Response) => {
	const validatedData: RegisterUser = matchedData(req);

	debug(validatedData);

	const hashed_password = await bcrypt.hash(validatedData.password, SALT_ROUNDS);

	try {
		const user = await registerUser({
			...validatedData,
			password: hashed_password,
		});

		res.status(201).send({ status: "success", data: user });
	} catch (err) {
		debug("Error when trying to register user: %o %O", validatedData, err);
		const { status_code, body } = handlePrismaError(err);
		res.status(status_code).send(body);
	}
};
