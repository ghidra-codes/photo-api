import Debug from "debug";
import { Request, Response, NextFunction } from "express";
import jwt, { TokenExpiredError } from "jsonwebtoken";
import { JwtAccessTokenPayload } from "../../types/jwt.types";
import { extractAndValidateAuthHeader } from "../../helpers/auth.helper";
import { ACCESS_TOKEN_SECRET } from "../../config";

const debug = Debug("api-uppgift-1:jwt");

export const validateAccessToken = async (req: Request, res: Response, next: NextFunction) => {
	let token: string | undefined;

	try {
		token = extractAndValidateAuthHeader(req, res, "Bearer");
	} catch (err) {
		debug("Authentication token is missing or invalid.", err);
		res.status(401).send({
			status: "fail",
			data: { message: "Missing or invalid authentication token" },
		});

		return;
	}

	try {
		const payload = jwt.verify(token, ACCESS_TOKEN_SECRET) as JwtAccessTokenPayload;

		req.user = {
			id: payload.id,
			email: payload.email,
			first_name: payload.first_name,
			last_name: payload.last_name,
		};

		next();
	} catch (err) {
		debug("JWT Verify failed: %O", err);

		if (err instanceof TokenExpiredError) {
			res.status(401).send({
				status: "fail",
				data: {
					message: "Authorization token has expired",
				},
			});
			return;
		}

		res.status(401).send({
			status: "fail",
			data: {
				message: "Authorization denied",
			},
		});
		return;
	}
};
