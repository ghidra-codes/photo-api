import prisma from "../prisma";
import { RegisterUser } from "../types/auth.types";

export const registerUser = (data: RegisterUser) => {
	return prisma.user.create({
		data,
	});
};
