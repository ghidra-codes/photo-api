// Import the function that validates required environment variables.
import { ValidateEnvVariables } from "./helpers/validate.env";

/**
 * Load and validate required environment variables.
 *
 * This ensures that critical environment variables exist before the application runs.
 */
export const { ACCESS_TOKEN_SECRET, REFRESH_TOKEN_SECRET, DATABASE_URL } = ValidateEnvVariables(
	"ACCESS_TOKEN_SECRET",
	"REFRESH_TOKEN_SECRET",
	"DATABASE_URL"
);
