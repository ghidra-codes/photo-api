import prisma from "../prisma";
import { CreatePhotoRequest, UpdatePhotoRequest } from "../types/photo.types";

/**
 * Fetches all photos for a given user.
 */
export const getPhotos = (userId: number) => {
	return prisma.photo.findMany({
		where: {
			userId: userId,
		},
	});
};

/**
 * Fetches a specific photo by ID for a given user.
 */
export const getPhoto = (userId: number, photoId: number) => {
	return prisma.photo.findUniqueOrThrow({
		where: {
			id: photoId,
			userId: userId,
		},
	});
};

/**
 * Creates a new photo for a user.
 */
export const createPhoto = (userId: number, data: CreatePhotoRequest) => {
	return prisma.photo.create({
		data: {
			...data,
			userId: userId,
		},
	});
};

/**
 * Updates an existing photo for a given user.
 */
export const updatePhoto = (data: UpdatePhotoRequest, userId: number, photoId: number) => {
	return prisma.photo.update({
		where: {
			id: photoId,
			userId: userId,
		},
		data,
	});
};

/**
 * Deletes a photo for a given user.
 */
export const deletePhoto = async (userId: number, photoId: number) => {
	return prisma.photo.delete({
		where: {
			id: photoId,
			userId: userId,
		},
	});
};
