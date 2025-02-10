import prisma from "../prisma";
import { CreatePhoto } from "../types/photo.types";

export const getPhotos = (userId: number) => {
	return prisma.photo.findMany({
		where: {
			userId: userId,
		},
	});
};

export const getPhoto = (photoId: number, userId: number) => {
	return prisma.photo.findUniqueOrThrow({
		where: {
			id: photoId,
			userId: userId,
		},
	});
};

export const createPhoto = (data: CreatePhoto, userId: number) => {
	return prisma.photo.create({
		data: {
			...data,
			userId: userId,
		},
	});
};
