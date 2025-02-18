import { User } from "@prisma/client";

/**
 * Type for registering a user, excluding the ID field from the User model.
 */
export type RegisterUserRequest = Omit<User, "id">;

/**
 * Type for updating a user, with optional fields based on the RegisterUserRequest type.
 */
export type UpdateUserRequest = Partial<RegisterUserRequest>;
