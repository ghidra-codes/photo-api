import Debug from "debug";
import { Request, Response } from "express";
import { handlePrismaError } from "../exceptions/prisma";
import { addPhotoToAlbum, createAlbum, deleteAlbum, deletePhotoFromAlbum, getAlbum, getAlbums, updateAlbum } from "../services/album.services";
import { matchedData } from "express-validator";
import { CreateAlbum, UpdateAlbum } from "../types/album.types";
import { PhotoId } from "../types/photo.types";
import { getPhoto } from "../services/photo.services";

// Create a new debug instance
const debug = Debug("api-uppgift-1:albums.controller");

/**
 * Get all albums
 */
export const index = async (req: Request, res: Response) => {
	if (!req.user) {
		throw new Error("Trying to access user on request but none exists. Check verification for this route");
	}

	const userId = req.user.id;

	try {
		const albums = await getAlbums(userId);

		res.send({
			status: "success",
			data: albums,
		});
	} catch (err) {
		debug("Error when trying to get authenticated user %d Albums: %O", userId, err);
		const { status_code, body } = handlePrismaError(err);
		res.status(status_code).send(body);
	}
};

/**
 * Get a single album
 */
export const show = async (req: Request, res: Response) => {
	if (!req.user) {
		throw new Error("Trying to access user on request but none exists. Check verification for this route");
	}

	const albumId = Number(req.params.albumId);

	if (isNaN(albumId)) {
		res.status(400).send({
			status: "fail",
			data: {
				message: "That is not a valid album ID",
			},
		});
		return;
	}

	try {
		const album = await getAlbum(req.user.id, albumId);

		res.send({
			status: "success",
			data: album,
		});
	} catch (err) {
		debug("Error when trying to get authenticated user %d Album: %O", req.user.email, err);
		const { status_code, body } = handlePrismaError(err, "Album");
		res.status(status_code).send(body);
	}
};

/**
 * Create a album
 */
export const store = async (req: Request, res: Response) => {
	if (!req.user) {
		throw new Error("Trying to access user on request but none exists. Check verification for this route");
	}

	const validatedData: CreateAlbum = matchedData(req);

	try {
		const album = await createAlbum(req.user.id, validatedData);

		res.status(201).send({
			status: "success",
			data: album,
		});
	} catch (err) {
		debug("Error when trying to create album: %O", err);
		const { status_code, body } = handlePrismaError(err);
		res.status(status_code).send(body);
	}
};

/**
 * Update a album
 */
export const update = async (req: Request, res: Response) => {
	if (!req.user) {
		throw new Error("Trying to access user on request but none exists. Check verification for this route");
	}

	const albumId = Number(req.params.albumId);

	if (isNaN(albumId)) {
		res.status(400).send({
			status: "fail",
			data: {
				message: "That is not a valid album ID",
			},
		});
		return;
	}

	const validatedData: UpdateAlbum = matchedData(req);

	try {
		const updatedAlbum = await updateAlbum(validatedData, req.user.id, albumId);

		res.send({ status: "success", data: updatedAlbum });
	} catch (err) {
		debug("Error when trying to update album: %O", err);
		const { status_code, body } = handlePrismaError(err, "Album");
		res.status(status_code).send(body);
	}
};

/**
 * Delete a album
 */
export const destroy = async (req: Request, res: Response) => {
	if (!req.user) {
		throw new Error("Trying to access user on request but none exists. Check verification for this route");
	}

	const albumId = Number(req.params.albumId);

	if (isNaN(albumId)) {
		res.status(400).send({
			status: "fail",
			data: {
				message: "That is not a valid album ID",
			},
		});
		return;
	}

	try {
		await deleteAlbum(req.user.id, albumId);
		res.status(204).send();
	} catch (err) {
		debug("Error when trying to delete album: %O", err);
		const { status_code, body } = handlePrismaError(err, "Album");
		res.status(status_code).send(body);
	}
};

/**
 * Add photo(s) to a album
 */
export const link = async (req: Request<{ albumId: number }, void, PhotoId | PhotoId[]>, res: Response) => {
	if (!req.user) {
		throw new Error("Trying to access user on request but none exists. Check verification for this route");
	}

	const albumId = Number(req.params.albumId);

	if (isNaN(albumId)) {
		res.status(400).send({
			status: "fail",
			data: {
				message: "That is not a valid album ID",
			},
		});
		return;
	}

	try {
		await getAlbum(req.user.id, albumId);
	} catch (err) {
		debug("Error when trying to get album: %O", err);
		const { status_code, body } = handlePrismaError(err, "Album");
		res.status(status_code).send(body);
		return;
	}

	try {
		const updatedAlbum = await addPhotoToAlbum(req.user.id, albumId, req.body);

		res.status(201).send({ status: "success", data: updatedAlbum });
	} catch (err) {
		debug("Error when trying to link photo to album: %O", err);
		const { status_code, body } = handlePrismaError(err, "One or more photos");
		res.status(status_code).send(body);
	}
};

/**
 * Remove photo(s) from album
 */
export const unlink = async (req: Request, res: Response) => {
	if (!req.user) {
		throw new Error("Trying to access user on request but none exists. Check verification for this route");
	}

	const albumId = Number(req.params.albumId);
	const photoId = Number(req.params.photoId);

	if (isNaN(albumId) || isNaN(photoId)) {
		res.status(400).send({
			status: "fail",
			data: {
				message: "Album ID or Photo ID is not valid",
			},
		});
		return;
	}

	try {
		await getAlbum(req.user.id, albumId);
	} catch (err) {
		debug("Error when trying to get album: %O", err);
		const { status_code, body } = handlePrismaError(err, "Album");
		res.status(status_code).send(body);
		return;
	}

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
