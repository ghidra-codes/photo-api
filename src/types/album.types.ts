import { Album } from "@prisma/client";

export type AlbumRequest = Omit<Album, "id">;
