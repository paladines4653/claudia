import type { AuthRepository } from "../../domain/repositories/auth-repository";
import type { Result } from "@shared/types";

export class Logout {
  constructor(private readonly authRepository: AuthRepository) {}

  async execute(token: string): Promise<Result<void>> {
    return this.authRepository.logout(token);
  }
}
