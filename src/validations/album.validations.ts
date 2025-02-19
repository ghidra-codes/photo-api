import { body, validationResult } from "express-validator";
import { Request, Response, NextFunction } from "express";
import { PhotoId } from "../types/photo.types";
import { containsId } from "./custom.validations";

/**
 * Validation rules for creating and updating a album.
 */
export const AlbumRules = [
	body("title")
		.isString()
		.withMessage("Title has to be a string")
		.bail()
		.trim()
		.isLength({ min: 3, max: 191 })
		.withMessage("Title must be between 3 and 191 characters"),
];

/**
 * Validation rules for linking photo(s) to a album.
 */
export const LinkRequestRules = [
	body().custom((value: PhotoId | PhotoId[]) => {
		if (!containsId(value)) {
			throw new Error("Request body must contain { id: number }, either as a single object or an array of objects");
		}
		return true;
	}),

	(req: Request<{ albumId: number }, void, PhotoId | PhotoId[]>, res: Response, next: NextFunction) => {
		const validationErrors = validationResult(req);
		if (!validationErrors.isEmpty()) {
			res.status(400).send({
				status: "fail",
				data: validationErrors.array(),
			});
			return;
		}
		next();
	},
];
