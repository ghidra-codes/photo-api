import { Album } from "@prisma/client";

/**
 * Type for album creation or update requests, excluding the id field from the Album model.
 */
export type AlbumRequest = Omit<Album, "id">;
