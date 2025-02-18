import { getUserByEmail } from "../services/user.services";

/**
 * Checks if an email is available.
 *
 * Converts the email to lowercase and queries the database.
 * Throws an error if the email is already in use.
 *
 * @param email - The email to check.
 * @returns {Promise<true>} Resolves if the email is available.
 */
export const isEmailAvailable = async (email: string) => {
	const lowercaseEmail = email.toLowerCase();
	const user = await getUserByEmail(lowercaseEmail);

	if (user) {
		throw new Error("Email already exists");
	}

	return true;
};
