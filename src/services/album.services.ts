import prisma from "../prisma";
import { CreateAlbumRequest, UpdateAlbumRequest } from "../types/album.types";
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

export const createAlbum = (userId: number, data: CreateAlbumRequest) => {
	return prisma.album.create({
		data: {
			...data,
			userId: userId,
		},
	});
};

export const updateAlbum = (data: UpdateAlbumRequest, userId: number, albumId: number) => {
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

export const addPhotoToAlbum = async (userId: number, albumId: number, photoIdOrIds: PhotoId | PhotoId[]) => {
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
