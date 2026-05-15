import type { User } from "../entities/user";
import type { Result } from "@shared/types";

export interface UserRepository {
  getById(id: number): Promise<Result<User>>;
}
