import Debug from "debug";
import { Request, Response, NextFunction } from "express";
import jwt, { TokenExpiredError } from "jsonwebtoken";
import { JwtAccessTokenPayload } from "../../types/jwt.types";
import { extractAndValidateAuthHeader } from "../../helpers/auth.helper";
import { getValidEnvVariable } from "../../helpers/validate.env";

const debug = Debug("prisma-books:jwt");

const ACCESS_TOKEN_SECRET = getValidEnvVariable("ACCESS_TOKEN_SECRET");

export const validateAccessToken = async (req: Request, res: Response, next: NextFunction) => {
	const token = extractAndValidateAuthHeader(req, res, "Bearer");

	if (!token) return;

	try {
		const payload = jwt.verify(token, ACCESS_TOKEN_SECRET) as JwtAccessTokenPayload;

		debug("Payload: %O", payload);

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
