import { JwtPayload } from "jsonwebtoken";

export interface JwtAccessTokenPayload extends JwtPayload {
	id: number;
	first_name: string;
	last_name: string;
	email: string;
}

export interface JwtRefreshTokenPayload extends JwtPayload {
	id: number;
}
