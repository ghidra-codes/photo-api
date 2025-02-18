import { Photo } from "@prisma/client";

/**
 * Type for representing the ID of a photo, includes only the ID field from the Photo model.
 */
export type PhotoId = Pick<Photo, "id">;

/**
 * Type for creating a photo, excluding the ID field from the Photo model.
 */
export type CreatePhotoRequest = Omit<Photo, "id">;

/**
 * Type for updating a photo, with optional fields based on the CreatePhotoRequest type.
 */
export type UpdatePhotoRequest = Partial<CreatePhotoRequest>;
