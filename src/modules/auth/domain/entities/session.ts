import type { User } from "@modules/users/domain/entities/user";

export interface Session {
  token: string;
  user: User;
  expiresAt: Date;
}
