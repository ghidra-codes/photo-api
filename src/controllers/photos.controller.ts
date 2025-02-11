import Debug from "debug";
import { Request, Response } from "express";
import { handlePrismaError } from "../exceptions/prisma";
import prisma from "../prisma";
import { getUserById } from "../services/user.services";
import { createPhoto, deletePhoto, getPhoto, getPhotos, updatePhoto } from "../services/photo.services";
import { CreatePhoto, UpdatePhoto } from "../types/photo.types";
import { matchedData } from "express-validator";

// Create a new debug instance
const debug = Debug("api-uppgift-1:photos_controller");

/**
 * Get all user photos
 *
 * GET /photos
 */
export const index = async (req: Request, res: Response) => {
	if (!req.user) {
		throw new Error("Trying to access user on request but none exists. Check verification for this route");
	}

	const userId = req.user.id;

	try {
		const photos = await getPhotos(userId);

		res.send({
			status: "success",
			data: photos,
		});
	} catch (err) {
		debug("Error when trying to get authenticated user %d Photos: %O", userId, err);
		const { status_code, body } = handlePrismaError(err);
		res.status(status_code).send(body);
	}
};

/**
 * Get a single user photo
 *
 * GET /photos/:photoId
 */
export const show = async (req: Request, res: Response) => {
	if (!req.user) {
		throw new Error("Trying to access user on request but none exists. Check verification for this route");
	}

	const photoId = Number(req.params.photoId);

	if (isNaN(photoId)) {
		res.status(400).send({
			status: "fail",
			data: {
				message: "That is not a valid photo ID",
			},
		});
		return;
	}

	try {
		const photo = await getPhoto(req.user.id, photoId);

		res.send({
			status: "success",
			data: photo,
		});
	} catch (err) {
		debug("Error when trying to get authenticated user %d Photo: %O", req.user.email, err);
		const { status_code, body } = handlePrismaError(err);
		res.status(status_code).send(body);
	}
};

/**
 * Create a user photo
 *
 * POST /photos
 */
export const store = async (req: Request, res: Response) => {
	if (!req.user) {
		throw new Error("Trying to access user on request but none exists. Check verification for this route");
	}

	const validatedData: CreatePhoto = matchedData(req);

	try {
		const photo = await createPhoto(req.user.id, validatedData);

		res.status(201).send({
			status: "success",
			data: photo,
		});
	} catch (err) {
		debug("Error when trying to create photo: %O", err);
		const { status_code, body } = handlePrismaError(err);
		res.status(status_code).send(body);
	}
};

/**
 * Update a user photo
 *
 * PATCH /photos/:photoId
 */
export const update = async (req: Request, res: Response) => {
	if (!req.user) {
		throw new Error("Trying to access user on request but none exists. Check verification for this route");
	}

	const photoId = Number(req.params.photoId);

	if (isNaN(photoId)) {
		res.status(400).send({
			status: "fail",
			data: {
				message: "That is not a valid photo ID",
			},
		});
		return;
	}

	const validatedData: UpdatePhoto = matchedData(req);

	try {
		const updatedPhoto = await updatePhoto(validatedData, req.user.id, photoId);

		res.send({ status: "success", data: updatedPhoto });
	} catch (err) {
		debug("Error when trying to update photo: %O", err);
		const { status_code, body } = handlePrismaError(err);
		res.status(status_code).send(body);
	}
};

/**
 * Delete a user photo
 *
 * DELETE /photos/photoId
 */
export const destroy = async (req: Request, res: Response) => {
	if (!req.user) {
		throw new Error("Trying to access user on request but none exists. Check verification for this route");
	}

	const photoId = Number(req.params.photoId);

	if (isNaN(photoId)) {
		res.status(400).send({
			status: "fail",
			data: {
				message: "That is not a valid photo ID",
			},
		});
		return;
	}

	try {
		await deletePhoto(req.user.id, photoId);
		res.status(204).send();
	} catch (err) {
		debug("Error when trying to delete photo: %O", err);
		const { status_code, body } = handlePrismaError(err);
		res.status(status_code).send(body);
	}
};
