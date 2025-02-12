import Debug from "debug";

// Create a new debug instance
const debug = Debug("api-uppgift-1:validate.env");

/**
 * Retrives the value of required environment variable.
 *
 * Terminates application if variable is missing from dotenv file.
 *
 * @param key
 */
export const getValidEnvVariable = (key: string): string => {
	const value = process.env[key];

	if (!value) {
		debug("🛑 ACCESS_TOKEN_SECRET and REFRESH_TOKEN_SECRET variables are requisites for application to run");
		debug("🪹 Missing variable: " + key);
		console.error("❌ Missing required environment variable(s)");
		console.error("Exiting application...");
		// Fail gracefully
		process.exit(1);
	}

	return value;
};
