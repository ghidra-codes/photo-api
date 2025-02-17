import prisma from "../prisma";
import { CreatePhotoRequest, UpdatePhotoRequest } from "../types/photo.types";

export const getPhotos = (userId: number) => {
	return prisma.photo.findMany({
		where: {
			userId: userId,
		},
	});
};

export const getPhoto = (userId: number, photoId: number) => {
	return prisma.photo.findUniqueOrThrow({
		where: {
			id: photoId,
			userId: userId,
		},
	});
};

export const createPhoto = (userId: number, data: CreatePhotoRequest) => {
	return prisma.photo.create({
		data: {
			...data,
			userId: userId,
		},
	});
};

export const updatePhoto = (data: UpdatePhotoRequest, userId: number, photoId: number) => {
	return prisma.photo.update({
		where: {
			id: photoId,
			userId: userId,
		},
		data,
	});
};

export const deletePhoto = async (userId: number, photoId: number) => {
	return prisma.photo.delete({
		where: {
			id: photoId,
			userId: userId,
		},
	});
};
