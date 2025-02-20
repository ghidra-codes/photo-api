import prisma from "../prisma";
import { AlbumRequest } from "../types/album.types";
import { PhotoId } from "../types/photo.types";

/**
 * Fetches all albums for a given user.
 */
export const getAlbums = (userId: number) => {
	return prisma.album.findMany({
		where: {
			userId: userId,
		},
		include: {
			photos: true,
		},
	});
};

/**
 * Fetches a specific album by ID for a given user.
 */
export const getAlbum = (userId: number, albumId: number) => {
	return prisma.album.findUniqueOrThrow({
		where: {
			id: albumId,
			userId: userId,
		},
		include: {
			photos: true,
		},
	});
};

/**
 * Creates a new album for a user.
 */
export const createAlbum = (userId: number, data: AlbumRequest) => {
	return prisma.album.create({
		data: {
			...data,
			userId: userId,
		},
	});
};

/**
 * Updates an existing album for a given user.
 */
export const updateAlbum = (data: AlbumRequest, userId: number, albumId: number) => {
	return prisma.album.update({
		where: {
			id: albumId,
			userId: userId,
		},
		data,
	});
};

/**
 * Deletes an album for a given user.
 */
export const deleteAlbum = async (userId: number, albumId: number) => {
	return prisma.album.delete({
		where: {
			id: albumId,
			userId: userId,
		},
	});
};

/**
 * Adds photo(s) to a specific album for a user.
 */
export const addPhotoToAlbum = async (userId: number, albumId: number, photoIdOrIds: PhotoId | PhotoId[]) => {
	const photoIds = Array.isArray(photoIdOrIds) ? photoIdOrIds : [photoIdOrIds];

	for (const photoId of photoIds) {
		const photo = await prisma.photo.findUnique({
			where: { id: photoId.id },
		});

		if (!photo || photo.userId !== userId) {
			throw new Error(`Photo with ID ${photoId.id} does not belong to the user with ID ${userId}.`);
		}
	}
	return prisma.album.update({
		where: {
			id: albumId,
			userId: userId,
		},
		data: {
			photos: {
				connect: photoIdOrIds,
			},
		},
		include: {
			photos: true,
		},
	});
};

/**
 * Removes a photo from a specific album for a user.
 */
export const deletePhotoFromAlbum = async (userId: number, albumId: number, photoId: number) => {
	return prisma.album.update({
		where: {
			id: albumId,
			userId: userId,
		},
		data: {
			photos: {
				disconnect: { id: photoId },
			},
		},
		include: {
			photos: true,
		},
	});
};
