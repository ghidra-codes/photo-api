import { Request, Response, NextFunction } from "express";

export const validateNonEmptyBody = (req: Request, res: Response, next: NextFunction) => {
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
