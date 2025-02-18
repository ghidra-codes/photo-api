import { Request, Response, NextFunction } from "express";

/**
 * Request type with a generic `T` for a strongly typed body.
 */
type RequestBodyType<T extends object> = Request<{}, {}, T>;

/**
 * Middleware that checks if the request body is not empty.
 *
 * Sends a 400 response if the body is empty.
 *
 * If not empty, calls `next()` to proceed.
 */
export const validateNonEmptyBody = <T extends object>(req: RequestBodyType<T>, res: Response, next: NextFunction) => {
	if (!Object.keys(req.body).length) {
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
