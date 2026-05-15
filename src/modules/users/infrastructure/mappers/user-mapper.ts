import type { UserDTO } from "../dtos/user-dto";
import type { User } from "../../domain/entities/user";

export class UserMapper {
  static toDomain(dto: UserDTO): User {
    return {
      id: dto.id,
      name: dto.name,
      email: dto.email,
      phone: dto.phone,
      website: dto.website,
    };
  }
}
