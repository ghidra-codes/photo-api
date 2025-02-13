import prisma from "../prisma";

export const findPhotoById = async (photoId: number): Promise<boolean> => {
	const count = await prisma.photo.count({
		where: { id: photoId },
	});

	return count > 0;
};

export const findAlbumById = async (albumId: number): Promise<boolean> => {
	const count = await prisma.album.count({
		where: { id: albumId },
	});

	return count > 0;
};
