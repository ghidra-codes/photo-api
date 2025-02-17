import Debug from "debug";
import { Request, Response } from "express";

// Create a new debug instance
const debug = Debug("api-uppgift-1:auth.helper");

/**
 * Validates that the request authorization is of the expected type.
 *
 * Returns the extracted payload from authorization header.
 *
 * @param expectedType
 */
export const extractAndValidateAuthHeader = (req: Request, res: Response, expectedType: "Basic" | "Bearer") => {
	if (!req.headers.authorization) {
		debug("Authorization header missing");
		throw new Error("Authorization header missing");
	}

	const [authType, payload] = req.headers.authorization.split(" ");

	if (authType.toLowerCase() !== expectedType.toLowerCase()) {
		debug("Authorization type is %s and not the expected %s", authType, expectedType);
		throw new Error("Authorization is not of expected type");
	}

	if (!payload) {
		debug("Payload in authorization header is empty");
		throw new Error("Payload in authorization header is empty");
	}

	return payload;
};
