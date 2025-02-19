import Debug from "debug";
import { Request, Response } from "express";
import jwt, { TokenExpiredError } from "jsonwebtoken";
import { StringValue } from "ms";
import { matchedData } from "express-validator";
import { isPasswordCorrect } from "../helpers/auth.helper";
import { getUserByEmail, getUserById } from "../services/user.services";
import { JwtAccessTokenPayload, JwtRefreshTokenPayload } from "../types/jwt.types";
import { ACCESS_TOKEN_SECRET, REFRESH_TOKEN_SECRET } from "../config";

// New debug instance
const debug = Debug("api-uppgift-1:auth.controller");

// Get environment variables
const ACCESS_TOKEN_LIFETIME = (process.env.ACCESS_TOKEN_LIFETIME as StringValue) || "10min";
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
 */
export const login = async (req: Request, res: Response) => {
	const { email, password }: LoginRequestBody = matchedData(req);

	// Verify user existence and check password validity
	const user = await getUserByEmail(email);
	const isPasswordValid = user ? await isPasswordCorrect(password, user.password) : false;

	// Deny access if user doesn't exist or the password is incorrect
	if (!user || !isPasswordValid) {
		debug("Authorization failed for user %s", email);
		res.status(401).send({
			status: "fail",
			data: {
				message: "Authentication failed. Email or password is incorrect.",
			},
		});
		return;
	}

	const access_payload: JwtAccessTokenPayload = {
		id: user.id,
		first_name: user.first_name,
		last_name: user.last_name,
		email: user.email,
	};

	const refresh_payload: JwtRefreshTokenPayload = {
		id: user.id,
	};

	const access_token = jwt.sign(access_payload, ACCESS_TOKEN_SECRET, {
		expiresIn: ACCESS_TOKEN_LIFETIME,
	});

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
 */
export const refresh = async (req: Request, res: Response) => {
	const refresh_token = (req.cookies as { refresh_token?: string }).refresh_token;

	if (!refresh_token) {
		debug("No refresh token found in cookies");
		res.status(401).send({
			status: "fail",
			data: {
				message: "Refresh token is required",
			},
		});
		return;
	}

	let refresh_payload: JwtRefreshTokenPayload;

	try {
		// Verify and decode the refresh token
		refresh_payload = jwt.verify(refresh_token, REFRESH_TOKEN_SECRET) as JwtRefreshTokenPayload;
	} catch (err) {
		debug("JWT Refresh Verify failed: %O", err);

		// Handle expired or invalid token errors
		if (err instanceof TokenExpiredError) {
			res.status(401).send({
				status: "fail",
				data: {
					message: "Refresh token has expired",
				},
			});
			return;
		}

		res.status(401).send({
			status: "fail",
			data: {
				message: "Invalid refresh token",
			},
		});
		return;
	}

	// Retrieve user based on decoded token
	const user = await getUserById(refresh_payload.id);

	if (!user) {
		debug("User with id %d does not exist", refresh_payload.id);
		res.status(404).send({
			status: "fail",
			data: {
				message: "User not found",
			},
		});
		return;
	}

	// Generate a new access token for authenticated user
	const access_payload: JwtAccessTokenPayload = {
		id: user.id,
		first_name: user.first_name,
		last_name: user.last_name,
		email: user.email,
	};

	const access_token = jwt.sign(access_payload, ACCESS_TOKEN_SECRET, {
		expiresIn: ACCESS_TOKEN_LIFETIME,
	});

	// Send new access token as a response
	res.send({
		status: "success",
		data: {
			access_token,
		},
	});
};
