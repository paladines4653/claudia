import type { AuthDataSource } from "./auth-data-source";
import type { Session } from "../../domain/entities/session";
import type { Result } from "@shared/types";
import { success, failure } from "@shared/types";

const mockSession: Session = {
  token: "mock-jwt-token-abc123",
  user: {
    id: 1,
    name: "Admin User",
    email: "admin@example.com",
    phone: "+1-555-0000",
    website: "admin.example.com",
  },
  expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
};

export class MockAuthDataSource implements AuthDataSource {
  async login(
    email: string,
    _password: string
  ): Promise<Result<Session>> {
    if (email === "admin@example.com") {
      return success(mockSession);
    }
    return failure(new Error("Invalid credentials"));
  }

  async logout(_token: string): Promise<Result<void>> {
    return success(undefined);
  }
}
