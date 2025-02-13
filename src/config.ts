import { ValidateEnvVariables } from "./helpers/validate.env";

// Ensure required env variables exist
ValidateEnvVariables("ACCESS_TOKEN_SECRET", "REFRESH_TOKEN_SECRET", "DATABASE_URL");

// Export validated environment secrets
export const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET as string;
export const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET as string;
