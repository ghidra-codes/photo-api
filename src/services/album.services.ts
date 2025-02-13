import prisma from "../prisma";
import { CreateAlbum, UpdateAlbum } from "../types/album.types";
import { PhotoId } from "../types/photo.types";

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

export const createAlbum = (userId: number, data: CreateAlbum) => {
	return prisma.album.create({
		data: {
			...data,
			userId: userId,
		},
	});
};

export const updateAlbum = (data: UpdateAlbum, userId: number, albumId: number) => {
	return prisma.album.update({
		where: {
			id: albumId,
			userId: userId,
		},
		data,
	});
};

export const deleteAlbum = async (userId: number, albumId: number) => {
	return prisma.album.delete({
		where: {
			id: albumId,
			userId: userId,
		},
	});
};

export const addPhotoToAlbum = async (userId: number, albumId: number, photoIdorIds: PhotoId | PhotoId[]) => {
	return prisma.album.update({
		where: {
			id: albumId,
			userId: userId,
		},
		data: {
			photos: {
				connect: photoIdorIds,
			},
		},
		include: {
			photos: true,
		},
	});
};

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
