// import { Request, Response, NextFunction } from "express";
// import prisma from "../prisma";
// import Debug from "debug";
// import { PhotoId } from "../types/photo.types";

// const debug = Debug("api-uppgift-1:validate.photo.exists");

// export const validatePhotoIdOrIds = (req: Request, res: Response, next: NextFunction) => {
// 	let photoIds: number[] = [];

// 	if (typeof req.body === "number") {
// 		photoIds = [req.body];
// 		console.log("req.body is a object", photoIds);
// 	} else if (Array.isArray(req.body)) {
// 		photoIds = req.body;
// 		console.log("req.body is a array", photoIds);
// 	} else {
// 		res.status(400).json({
// 			status: "fail",
// 			data: { message: "Invalid format: Expected a single photo ID or an array of IDs" },
// 		});

// 		return;
// 	}
// 	// Continue from here

// 	next();
// };
