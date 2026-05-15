import { describe, it, expect } from "vitest";
import { UserMapper } from "./user-mapper";
import type { UserDTO } from "../dtos/user-dto";

const mockDTO: UserDTO = {
  id: 1,
  name: "Leanne Graham",
  email: "leanne@example.com",
  phone: "1-770-736-8031",
  website: "hildegard.org",
};

describe("UserMapper", () => {
  it("maps a UserDTO to a User entity", () => {
    const result = UserMapper.toDomain(mockDTO);

    expect(result).toEqual({
      id: 1,
      name: "Leanne Graham",
      email: "leanne@example.com",
      phone: "1-770-736-8031",
      website: "hildegard.org",
    });
  });

  it("handles DTOs with extra fields without breaking", () => {
    const dtoWithExtra = {
      ...mockDTO,
      address: {
        street: "Kulas Light",
        suite: "Apt. 556",
        city: "Gwenborough",
        zipcode: "92998-3874",
      },
      company: {
        name: "Romaguera-Crona",
        catchPhrase: "Multi-layered client-server neural-net",
        bs: "harness real-time e-markets",
      },
    };

    const result = UserMapper.toDomain(dtoWithExtra);

    expect(result.id).toBe(1);
    expect(result.name).toBe("Leanne Graham");
  });
});
