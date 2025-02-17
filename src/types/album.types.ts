import { Album } from "@prisma/client";

export type CreateAlbumRequest = Omit<Album, "id">;

export type UpdateAlbumRequest = Partial<CreateAlbumRequest>;
