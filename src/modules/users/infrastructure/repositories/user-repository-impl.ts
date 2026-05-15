import type { UserRepository } from "../../domain/repositories/user-repository";
import type { UserDataSource } from "../datasources/user-data-source";
import type { User } from "../../domain/entities/user";
import type { Result } from "@shared/types";
import { UserMapper } from "../mappers/user-mapper";

export class UserRepositoryImpl implements UserRepository {
  constructor(private readonly dataSource: UserDataSource) {}

  async getById(id: number): Promise<Result<User>> {
    const dtoResult = await this.dataSource.getById(id);
    if (!dtoResult.ok) return dtoResult;
    return { ok: true, value: UserMapper.toDomain(dtoResult.value) };
  }
}
