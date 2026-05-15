import type { UserRepository } from "../../domain/repositories/user-repository";
import type { User } from "../../domain/entities/user";
import type { Result } from "@shared/types";
import { failure } from "@shared/types";

export class GetUserDetails {
  constructor(private readonly userRepository: UserRepository) {}

  async execute(userId: number): Promise<Result<User>> {
    try {
      return await this.userRepository.getById(userId);
    } catch (error) {
      return failure(
        error instanceof Error ? error : new Error("Unknown error")
      );
    }
  }
}
