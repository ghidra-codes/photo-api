import Debug from "debug";

// Create a new debug instance
const debug = Debug("api-uppgift-1:validate.env");

/**
 * Validates required environment variables and returns an object containing their values.
 *
 * Terminates the application if any required variable is missing from the environment.
 *
 * @param keys - A list of environment variable names to validate.
 * @returns An object with environment variable names as keys and their values.
 */
export const ValidateEnvVariables = (...keys: string[]) => {
	const missingVariables: string[] = [];
	const validatedVariables: Record<string, string> = {};

	// Loop through each key to check for its existence in process.env
	keys.forEach((key) => {
		const value = process.env[key];

		// If the variable is missing, add the key to the missingVariables array.
		if (!value) {
			missingVariables.push(key);
		} else {
			// Otherwise, store the variable's value in the validatedVariables object.
			validatedVariables[key] = value;
		}
	});

	// If any variables are missing, log and terminate the process
	if (missingVariables.length > 0) {
		debug(`🛑 Missing required environment variables: \x1b[1;31m${missingVariables.join(", ")}\x1b[0m`);
		debug("❌ Check dotenv file for required variables before restarting server");
		console.error("Exiting application...");
		// Fail gracefully
		process.exit(1);
	}

	return validatedVariables;
};
