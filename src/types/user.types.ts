import { User } from "@prisma/client";

export type RegisterUser = Omit<User, "id">;

export type UpdateUser = Partial<RegisterUser>;
