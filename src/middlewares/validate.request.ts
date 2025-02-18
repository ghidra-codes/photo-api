import { Request, Response } from "express";
import { validationResult } from "express-validator";
import { NextFunction } from "express";

/**
 * Middleware that validates the request and sends a 400 response if there are validation errors.
 */
export const validateRequest = (req: Request, res: Response, next: NextFunction) => {
	const validationErrors = validationResult(req);
	if (!validationErrors.isEmpty()) {
		res.status(400).send({
			status: "fail",
			data: validationErrors.array(),
		});
		return;
	}

	next();
};
