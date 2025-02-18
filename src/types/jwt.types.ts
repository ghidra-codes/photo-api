import { JwtPayload } from "jsonwebtoken";

/**
 * Interface defining the payload structure of a JWT access token, including user details.
 */
export interface JwtAccessTokenPayload extends JwtPayload {
	id: number;
	first_name: string;
	last_name: string;
	email: string;
}

/**
 * Interface defining the payload structure of a JWT refresh token, including only the user's ID.
 */
export interface JwtRefreshTokenPayload extends JwtPayload {
	id: number;
}
