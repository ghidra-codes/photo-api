import bcrypt from "bcrypt";
import Debug from "debug";
import { Request, Response } from "express";
import { handlePrismaError } from "../exceptions/prisma";
import { StringValue } from "ms";
import prisma from "../prisma";
import { RegisterUser } from "../types/auth.types";
import { matchedData, validationResult } from "express-validator";
import { registerUser } from "../services/user_services";

const debug = Debug("api-uppgift-1:auth_controller");

const ACCESS_TOKEN_LIFETIME = (process.env.ACCESS_TOKEN_LIFETIME as StringValue) || "5min";
const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET;
const REFRESH_TOKEN_LIFETIME = (process.env.REFRESH_TOKEN_LIFETIME as StringValue) || "1h";
const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET;
const SALT_ROUNDS = Number(process.env.SALT_ROUNDS) || 10;

if (!ACCESS_TOKEN_SECRET || !REFRESH_TOKEN_SECRET) {
	debug("🛑 ACCESS_TOKEN_SECRET and REFRESH_TOKEN_SECRET variables are requisites for application to run");
	console.error("❌ Missing required environment variable(s)");
	console.error("Exiting application...");
	process.exit(1);
}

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
