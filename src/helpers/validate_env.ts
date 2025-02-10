import Debug from "debug";
import { StringValue } from "ms";

const debug = Debug("api-uppgift-1:validate_env");

export const getValidEnvVariable = (key: string): string => {
	const value = process.env[key];

	if (!value) {
		debug("🛑 ACCESS_TOKEN_SECRET and REFRESH_TOKEN_SECRET variables are requisites for application to run");
		debug("🪹 Missing variable: " + key);
		console.error("❌ Missing required environment variable(s)");
		console.error("Exiting application...");
		process.exit(1);
	}

	return value;
};
