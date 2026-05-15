import type { AuthRepository } from "../../domain/repositories/auth-repository";
import type { Session } from "../../domain/entities/session";
import type { Result } from "@shared/types";

export class Login {
  constructor(private readonly authRepository: AuthRepository) {}

  async execute(email: string, password: string): Promise<Result<Session>> {
    return this.authRepository.login(email, password);
  }
}
