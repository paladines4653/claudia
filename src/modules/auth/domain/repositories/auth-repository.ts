import type { Session } from "../entities/session";
import type { Result } from "@shared/types";

export interface AuthRepository {
  login(email: string, password: string): Promise<Result<Session>>;
  logout(token: string): Promise<Result<void>>;
}
