import Debug from "debug";

// Create a new debug instance
const debug = Debug("api-uppgift-1:validate.env");

/**
 * Validates required environment variables.
 *
 * Terminates application if variable(s) is missing from dotenv file.
 *
 * @param key
 */
export const ValidateEnvVariables = (...keys: string[]): void => {
	const missingVariables: string[] = [];

	keys.forEach((key) => {
		const value = process.env[key];

		if (!value) missingVariables.push(key);
	});

	if (missingVariables.length > 0) {
		debug("🛑 Missing required environment variables:", missingVariables.join(", "));
		debug("❌ Check dotenv file for required variables before restarting server");
		console.error("Exiting application...");
		// Fail gracefully
		process.exit(1);
	}
};
