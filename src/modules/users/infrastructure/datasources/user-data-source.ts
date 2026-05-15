import type { UserDTO } from "../dtos/user-dto";
import type { Result } from "@shared/types";

export interface UserDataSource {
  getById(id: number): Promise<Result<UserDTO>>;
}
