import Debug from "debug";
import { Request, Response } from "express";
import { handlePrismaError } from "../exceptions/prisma";
import { PhotoId } from "../types/photo.types";
import { getPhoto } from "../services/photo.services";
import { addPhotoToAlbum, deletePhotoFromAlbum, getAlbum } from "../services/album.services";
import { containsId } from "../helpers/validate.id";

// Create a new debug instance
const debug = Debug("api-uppgift-1:album-photo.controller");

/**
 * Add photo(s) to a user album
 */
export const link = async (req: Request<{ albumId: number }, void, PhotoId | PhotoId[]>, res: Response) => {
	if (!req.user) {
		throw new Error("User is not authenticated, but should be for this route.");
	}

	const albumId = Number(req.params.albumId);
	if (!albumId) {
		res.status(400).send({
			status: "fail",
			data: {
				message: "That is not a valid album ID",
			},
		});
		return;
	}

	// Ensure the album exists and belongs to the authenticated user
	try {
		await getAlbum(req.user.id, albumId);
	} catch (err) {
		debug("Error when trying to get album: %O", err);
		const { status_code, body } = handlePrismaError(err, "Album");
		res.status(status_code).send(body);
		return;
	}

	// Ensure the request body is not empty
	if (!Object.keys(req.body).length) {
		res.status(400).send({
			status: "fail",
			data: {
				message: "Request body cannot be empty",
			},
		});
		return;
	}

	// Validate that the request body contains a photo ID or an array of IDs
	if (!containsId(req.body)) {
		res.status(400).send({
			status: "fail",
			data: {
				message: "Request body must contain { id: number }, either as a single object or an array of objects",
			},
		});
		return;
	}

	// Attempt to link the photo(s) to the album
	try {
		const updatedAlbum = await addPhotoToAlbum(req.user.id, albumId, req.body);

		res.status(201).send({
			status: "success",
			data: updatedAlbum,
		});
	} catch (err) {
		debug("Error when trying to link photo to album: %O", err);
		const { status_code, body } = handlePrismaError(err, "One or more photos");
		res.status(status_code).send(body);
	}
};

/**
 * Delete a photo from a user album
 */
export const unlink = async (req: Request, res: Response) => {
	if (!req.user) {
		throw new Error("User is not authenticated, but should be for this route.");
	}

	const albumId = Number(req.params.albumId);
	const photoId = Number(req.params.photoId);

	if (!albumId) {
		res.status(400).send({
			status: "fail",
			data: {
				message: "Album ID is not valid",
			},
		});
		return;
	}

	if (!photoId) {
		res.status(400).send({
			status: "fail",
			data: {
				message: "Photo ID is not valid",
			},
		});
		return;
	}

	// Ensure the album exists and belongs to the authenticated user
	try {
		await getAlbum(req.user.id, albumId);
	} catch (err) {
		debug("Error when trying to get album: %O", err);
		const { status_code, body } = handlePrismaError(err, "Album");
		res.status(status_code).send(body);
		return;
	}

	// Ensure the photo exists and attempt to unlink it from the album
	try {
		await getPhoto(req.user.id, photoId);
		await deletePhotoFromAlbum(req.user.id, albumId, photoId);

		res.status(204).send();
	} catch (err) {
		debug("Error when trying to delete photo from album: %O", err);
		const { status_code, body } = handlePrismaError(err, "Photo");
		res.status(status_code).send(body);
	}
};
