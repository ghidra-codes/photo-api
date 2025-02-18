import prisma from "../prisma";
import { RegisterUserRequest, UpdateUserRequest } from "../types/user.types";

/**
 * Fetches a user by their email.
 */
export const getUserByEmail = (email: string) => {
	return prisma.user.findUnique({
		where: {
			email,
		},
	});
};

/**
 * Fetches a user by their ID.
 */
export const getUserById = (userId: number) => {
	return prisma.user.findUnique({
		where: {
			id: userId,
		},
	});
};

/**
 * Registers a new user.
 */
export const registerUser = (data: RegisterUserRequest) => {
	return prisma.user.create({
		data,
	});
};

/**
 * Updates an existing user by their ID.
 */
export const updateUser = (userId: number, data: UpdateUserRequest) => {
	return prisma.user.update({
		where: {
			id: userId,
		},
		data,
	});
};
