import { AuthenticatedUser } from "../auth.types";

declare global {
	namespace Express {
		export interface Request {
			user?: AuthenticatedUser;
		}
	}
}
