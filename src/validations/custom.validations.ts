import { CustomValidator } from "express-validator";
import { getUserByEmail } from "../services/user.services";

export const isEmailAvailable: CustomValidator = async (value: string) => {
	const user = await getUserByEmail(value);

	if (user) {
		throw new Error("Email already exists");
	}
	return true;
};
