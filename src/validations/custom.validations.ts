import { getUserByEmail } from "../services/user.services";

export const isEmailAvailable = async (email: string) => {
	const lowercaseEmail = email.toLowerCase();
	const user = await getUserByEmail(lowercaseEmail);

	if (user) {
		throw new Error("Email already exists");
	}

	return true;
};
