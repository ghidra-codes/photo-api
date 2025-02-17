import { Request, Response, NextFunction } from "express";

type RequestBodyType<T extends object> = Request<{}, {}, T>;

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
