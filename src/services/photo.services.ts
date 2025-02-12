import prisma from "../prisma";
import { CreatePhoto, UpdatePhoto } from "../types/photo.types";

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

export const createPhoto = (userId: number, data: CreatePhoto) => {
	return prisma.photo.create({
		data: {
			...data,
			userId: userId,
		},
	});
};

export const updatePhoto = (data: UpdatePhoto, userId: number, photoId: number) => {
	return prisma.photo.update({
		where: {
			id: photoId,
			userId: userId,
		},
		data,
	});
};

export const deletePhoto = async (userId: number, photoId: number) => {
	await prisma.photoToAlbum.deleteMany({
		where: { photoId },
	});

	return prisma.photo.delete({
		where: {
			id: photoId,
			userId: userId,
		},
	});
};
