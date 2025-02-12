import Debug from "debug";
import { Request, Response } from "express";
import jwt, { TokenExpiredError } from "jsonwebtoken";
import { StringValue } from "ms";
import { matchedData } from "express-validator";
import { getUserByEmail, getUserById } from "../services/user.services";
import { getValidEnvVariable } from "../helpers/validate.env";
import { JwtAccessTokenPayload, JwtRefreshTokenPayload } from "../types/jwt.types";
import { isPasswordCorrect } from "../helpers/auth.utils";

// New debug instance
const debug = Debug("api-uppgift-1:auth.controller");

// Get environment variables
const ACCESS_TOKEN_SECRET = getValidEnvVariable("ACCESS_TOKEN_SECRET");
// Remember to change "45min" back before deploying
const ACCESS_TOKEN_LIFETIME = (process.env.ACCESS_TOKEN_LIFETIME as StringValue) || "45min";
const REFRESH_TOKEN_SECRET = getValidEnvVariable("REFRESH_TOKEN_SECRET");
const REFRESH_TOKEN_LIFETIME = (process.env.REFRESH_TOKEN_LIFETIME as StringValue) || "1h";

/**
 * Minimal interface for required data from request
 */
interface LoginRequestBody {
	email: string;
	password: string;
}

/**
 * Log in a user
 *
 * POST /login
 */
export const login = async (req: Request, res: Response) => {
	const { email, password }: LoginRequestBody = matchedData(req);

	const user = await getUserByEmail(email);

	if (!user || !(await isPasswordCorrect(password, user.password))) {
		debug("Authorization failed for user %s", email);
		res.status(401).send({
			status: "fail",
			data: { message: "Authorization required" },
		});
		return;
	}

	const payload: JwtAccessTokenPayload = {
		id: user.id,
		first_name: user.first_name,
		last_name: user.last_name,
		email: user.email,
	};

	const access_token = jwt.sign(payload, ACCESS_TOKEN_SECRET, {
		expiresIn: ACCESS_TOKEN_LIFETIME,
	});

	const refresh_payload: JwtRefreshTokenPayload = {
		id: user.id,
	};

	const refresh_token = jwt.sign(refresh_payload, REFRESH_TOKEN_SECRET, {
		expiresIn: REFRESH_TOKEN_LIFETIME,
	});

	res.cookie("refresh_token", refresh_token, {
		httpOnly: true,
		sameSite: "strict",
		path: "/refresh",
	});

	res.send({
		status: "success",
		data: {
			access_token,
		},
	});
};

/**
 * Creates a new access_token via refresh_token cookie
 *
 * POST /refresh
 */
export const refresh = async (req: Request, res: Response) => {
	const refresh_token: string | undefined = req.cookies.refresh_token;

	if (!refresh_token) {
		debug("No refresh token found in cookies");
		res.status(401).send({
			status: "fail",
			data: { message: "Authorization required" },
		});
		return;
	}

	let refresh_payload: JwtRefreshTokenPayload;

	try {
		refresh_payload = jwt.verify(refresh_token, REFRESH_TOKEN_SECRET) as JwtRefreshTokenPayload;
	} catch (err) {
		debug("JWT Refresh Verify failed: %O", err);

		if (err instanceof TokenExpiredError) {
			res.status(401).send({
				status: "fail",
				data: { message: "Refresh token has expired" },
			});
			return;
		}

		res.status(401).send({
			status: "fail",
			data: { message: "Authorization denied" },
		});
		return;
	}

	const user = await getUserById(refresh_payload.id);

	if (!user) {
		debug("User with id %d does not exist", refresh_payload.id);
		res.status(401).send({
			status: "fail",
			data: { message: "Authorization required" },
		});
		return;
	}

	const access_payload: JwtAccessTokenPayload = {
		id: user.id,
		first_name: user.first_name,
		last_name: user.last_name,
		email: user.email,
	};

	const access_token = jwt.sign(access_payload, ACCESS_TOKEN_SECRET, {
		expiresIn: ACCESS_TOKEN_LIFETIME,
	});

	res.send({
		status: "success",
		data: {
			access_token,
		},
	});
};
