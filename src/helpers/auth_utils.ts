import Debug from "debug";
import bcrypt from "bcrypt";

const debug = Debug("api-uppgift-1:auth_utils");

export const isPasswordCorrect = async (password: string, hashedPassword: string) => {
	try {
		return await bcrypt.compare(password, hashedPassword);
	} catch (err) {
		debug("Error when comparing passwords", err);
		return false;
	}
};
