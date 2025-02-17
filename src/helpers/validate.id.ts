import { PhotoId } from "../types/photo.types";

export const containsId = (body: PhotoId | PhotoId[]): boolean => {
	if (Array.isArray(body)) {
		return body.every((item) => "id" in item && !isNaN(item.id));
	}
	return "id" in body && !isNaN(body.id);
};
