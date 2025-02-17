import { Photo } from "@prisma/client";

export type PhotoId = Pick<Photo, "id">;

export type CreatePhotoRequest = Omit<Photo, "id">;

export type UpdatePhotoRequest = Partial<CreatePhotoRequest>;
