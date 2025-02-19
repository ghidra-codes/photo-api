import { Request, Response } from "express";
import { validationResult } from "express-validator";
import { NextFunction } from "express";

/**
 * Middleware to validate the request body.
 *
 * Checks if there are any validation errors using `express-validator`.
 *
 * If the body is empty, it sends a `400` response with an error message.
 */
export const validateRequest = (req: Request<{}, {}, Record<string, unknown>>, res: Response, next: NextFunction) => {
	const validationErrors = validationResult(req);
	if (!validationErrors.isEmpty()) {
		res.status(400).send({
			status: "fail",
			data: validationErrors.array(),
		});
		return;
	}

	if (["POST", "PATCH"].includes(req.method) && !Object.keys(req.body).length) {
		res.status(400).send({
			status: "fail",
			data: {
				message: "Request body cannot be empty",
			},
		});
		return;
	}

	next();
};
