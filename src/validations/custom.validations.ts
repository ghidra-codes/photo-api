import { getUserByEmail } from "../services/user.services";
import { PhotoId } from "../types/photo.types";
import { getPhoto } from "../services/photo.services";

/**
 * Checks if an email is available.
 *
 * Converts the email to lowercase and queries the database.
 * Throws an error if the email is already in use.
 *
 * @param email - The email to check.
 * @returns Promise<true> resolves if the email is available.
 */
export const isEmailAvailable = async (email: string) => {
	const lowercaseEmail = email.toLowerCase();
	const user = await getUserByEmail(lowercaseEmail);

	if (user) {
		throw new Error("Email already exists");
	}

	return true;
};

/**
 * Checks whether the request body contains an "id" key with a number value.
 *
 * Supports both a single object and an array of objects.
 *
 * @param body
 * @returns A boolean indicating if all objects contain an "id" key with a number value.
 */
export const containsId = (body: PhotoId | PhotoId[]): boolean => {
	// If body is an array, check every item for a valid "id"
	if (Array.isArray(body)) {
		return body.every((item) => typeof item === "object" && "id" in item && Number.isInteger(item.id));
	}
	// If body is a single object, check for a valid "id"
	return typeof body === "object" && "id" in body && Number.isInteger(body.id);
};

/**
 * Checks that the provided photo(s) belong to the specified user.
 *
 * @param userId - The ID of the user to validate against.
 * @param photoIdOrIds - A single `PhotoId` or an array of `PhotoId`s to check.
 */
export const checkPhotoOwner = async (userId: number, photoIdOrIds: PhotoId | PhotoId[]) => {
	const photoIds = Array.isArray(photoIdOrIds) ? photoIdOrIds : [photoIdOrIds];

	for (const photoId of photoIds) {
		const photo = await getPhoto(userId, photoId.id);

		if (!photo || photo.userId !== userId) {
			throw new Error(`Photo with ID ${photoId.id} does not belong to the user with ID ${userId}.`);
		}
	}
};
