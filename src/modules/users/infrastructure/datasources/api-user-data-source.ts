import type { UserDataSource } from "./user-data-source";
import type { UserDTO } from "../dtos/user-dto";
import type { Result } from "@shared/types";
import { success, failure } from "@shared/types";

export class ApiUserDataSource implements UserDataSource {
  private readonly baseUrl: string;

  constructor(baseUrl = "https://jsonplaceholder.typicode.com") {
    this.baseUrl = baseUrl;
  }

  async getById(id: number): Promise<Result<UserDTO>> {
    try {
      const response = await fetch(`${this.baseUrl}/users/${id}`);
      if (!response.ok) {
        return failure(
          new Error(`API error: ${response.status} ${response.statusText}`)
        );
      }
      const dto: UserDTO = await response.json();
      return success(dto);
    } catch (error) {
      return failure(
        error instanceof Error ? error : new Error("Network error")
      );
    }
  }
}
