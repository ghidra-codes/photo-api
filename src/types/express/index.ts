import { AuthenticatedUser } from "../auth.types";

/**
 * Extends the Request interface to optionally include a user property of type AuthenticatedUser.
 */
declare module "express-serve-static-core" {
	interface Request {
		user?: AuthenticatedUser;
	}
}
