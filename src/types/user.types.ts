import { User } from "@prisma/client";

export type RegisterUserRequest = Omit<User, "id">;

export type UpdateUserRequest = Partial<RegisterUserRequest>;
