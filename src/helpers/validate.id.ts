import { PhotoId } from "../types/photo.types";

/**
 * Checks whether the request body contains an "id" key with a numeric value.
 *
 * Supports both a single object and an array of objects.
 *
 * @param body
 * @returns A boolean indicating if all objects contain an "id" key with a number value.
 */
export const containsId = (body: PhotoId | PhotoId[]): boolean => {
	// If body is an array, check every item for a valid "id"
	if (Array.isArray(body)) {
		return body.every((item) => "id" in item && !isNaN(item.id));
	}
	// If body is a single object, check for a valid "id"
	return "id" in body && !isNaN(body.id);
};
