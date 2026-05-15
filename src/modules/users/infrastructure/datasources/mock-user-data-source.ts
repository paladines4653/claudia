import type { UserDataSource } from "./user-data-source";
import type { UserDTO } from "../dtos/user-dto";
import type { Result } from "@shared/types";
import { success, failure } from "@shared/types";

const mockUsers: Record<number, UserDTO> = {
  1: {
    id: 1,
    name: "Leanne Graham",
    email: "leanne@example.com",
    phone: "1-770-736-8031",
    website: "hildegard.org",
  },
  2: {
    id: 2,
    name: "Ervin Howell",
    email: "ervin@example.com",
    phone: "1-010-692-6593",
    website: "anastasia.net",
  },
};

export class MockUserDataSource implements UserDataSource {
  async getById(id: number): Promise<Result<UserDTO>> {
    const user = mockUsers[id];
    if (!user) {
      return failure(new Error(`User with id ${id} not found`));
    }
    return success(user);
  }
}
