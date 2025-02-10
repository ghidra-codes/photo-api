import prisma from "../prisma";
import { RegisterUser, UpdateUser } from "../types/user.types";

export const getUserByEmail = (email: string) => {
	return prisma.user.findUnique({
		where: {
			email,
		},
	});
};

export const getUserById = (userId: number) => {
	return prisma.user.findUnique({
		where: {
			id: userId,
		},
	});
};

export const registerUser = (data: RegisterUser) => {
	return prisma.user.create({
		data,
	});
};

export const updateUser = (userId: number, data: UpdateUser) => {
	return prisma.user.update({
		where: {
			id: userId,
		},
		data,
	});
};
