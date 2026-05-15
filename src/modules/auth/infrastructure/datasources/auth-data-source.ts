import type { Session } from "../../domain/entities/session";
import type { Result } from "@shared/types";

export interface AuthDataSource {
  login(email: string, password: string): Promise<Result<Session>>;
  logout(token: string): Promise<Result<void>>;
}
