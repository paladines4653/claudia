import { describe, it, expect, vi } from "vitest";
import { GetUserDetails } from "./get-user-details";
import type { UserRepository } from "../../domain/repositories/user-repository";
import type { User } from "../../domain/entities/user";
import { success, failure } from "@shared/types";

function createMockRepo(overrides?: Partial<UserRepository>): UserRepository {
  return {
    getById: vi.fn(),
    ...overrides,
  };
}

const mockUser: User = {
  id: 1,
  name: "Leanne Graham",
  email: "leanne@example.com",
  phone: "1-770-736-8031",
  website: "hildegard.org",
};

describe("GetUserDetails", () => {
  it("returns a user when the repository resolves successfully", async () => {
    const mockRepo = createMockRepo({
      getById: vi.fn().mockResolvedValue(success(mockUser)),
    });
    const useCase = new GetUserDetails(mockRepo);

    const result = await useCase.execute(1);

    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.value).toEqual(mockUser);
    }
  });

  it("returns an error when the user is not found", async () => {
    const mockRepo = createMockRepo({
      getById: vi
        .fn()
        .mockResolvedValue(failure(new Error("User not found"))),
    });
    const useCase = new GetUserDetails(mockRepo);

    const result = await useCase.execute(999);

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error.message).toBe("User not found");
    }
  });

  it("calls repository.getById with the correct id", async () => {
    const getById = vi.fn().mockResolvedValue(success(mockUser));
    const mockRepo = createMockRepo({ getById });
    const useCase = new GetUserDetails(mockRepo);

    await useCase.execute(42);

    expect(getById).toHaveBeenCalledWith(42);
  });

  it("propagates unexpected errors from the repository", async () => {
    const mockRepo = createMockRepo({
      getById: vi.fn().mockRejectedValue(new Error("Network error")),
    });
    const useCase = new GetUserDetails(mockRepo);

    const result = await useCase.execute(1);

    expect(result.ok).toBe(false);
    if (!result.ok) {
      expect(result.error.message).toBe("Network error");
    }
  });
});
