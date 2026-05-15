# Next.js Clean Architecture Boilerplate — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a complete, forkable Next.js 16.2.6 boilerplate with Clean Architecture modules (users + auth), Atomic Design system, and full TDD test suite.

**Architecture:** Two Clean Architecture modules (users full implementation, auth skeleton), shared Atomic Design components, Composition Root pattern in `app/`. Dependencies flow inward — domain never imports from outer layers.

**Tech Stack:** Next.js 16.2.6, TypeScript 5, Tailwind CSS, Vitest, React Testing Library, npm

---

### Task 1: Initialize Next.js Project & Install Dependencies

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `next.config.ts`
- Create: `tailwind.config.ts`
- Create: `postcss.config.mjs`
- Create: `vitest.config.ts`
- Create: `.gitignore`

- [ ] **Step 1: Create `package.json`**

```json
{
  "name": "claudia",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "test": "vitest run",
    "test:watch": "vitest",
    "test:coverage": "vitest run --coverage"
  },
  "dependencies": {
    "next": "16.2.6",
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "@testing-library/jest-dom": "^6.6.3",
    "@testing-library/react": "^16.1.0",
    "@types/node": "^22.0.0",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "@vitejs/plugin-react": "^4.3.4",
    "jsdom": "^25.0.1",
    "tailwindcss": "^4.0.0",
    "@tailwindcss/postcss": "^4.0.0",
    "typescript": "^5.7.0",
    "vitest": "^3.0.0"
  }
}
```

- [ ] **Step 2: Install dependencies**

```bash
cd /home/jrpaladines/dev/claudia && npm install
```

Expected: All packages install without errors.

- [ ] **Step 3: Create `tsconfig.json`**

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "react-jsx",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": {
      "@/*": ["./src/*"],
      "@modules/*": ["./src/modules/*"],
      "@components/*": ["./src/components/*"],
      "@shared/*": ["./src/shared/*"]
    },
    "baseUrl": "."
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

- [ ] **Step 4: Create `next.config.ts`**

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
};

export default nextConfig;
```

- [ ] **Step 5: Create `tailwind.config.ts`**

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;
```

- [ ] **Step 6: Create `postcss.config.mjs`**

```javascript
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
```

- [ ] **Step 7: Create `vitest.config.ts`**

```typescript
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@modules": path.resolve(__dirname, "./src/modules"),
      "@components": path.resolve(__dirname, "./src/components"),
      "@shared": path.resolve(__dirname, "./src/shared"),
    },
  },
});
```

- [ ] **Step 8: Create `vitest.setup.ts`**

```typescript
import "@testing-library/jest-dom/vitest";
```

- [ ] **Step 9: Create `.gitignore`**

```
# dependencies
/node_modules
/.pnp
.pnp.*
.yarn/*

# testing
/coverage

# next.js
/.next/
/out/

# production
/build

# misc
.DS_Store
*.pem

# debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*

# local env files
.env*.local

# vercel
.vercel

# typescript
*.tsbuildinfo
next-env.d.ts

# IDE
.idea
.vscode
```

- [ ] **Step 10: Verify project builds**

```bash
cd /home/jrpaladines/dev/claudia && npx next build 2>&1 | tail -5
```

Expected: Build succeeds (may warn about empty pages, which is fine).

---

### Task 2: Create Shared Types, Utils, and Constants

**Files:**
- Create: `src/shared/types/index.ts`
- Create: `src/shared/utils/index.ts`
- Create: `src/shared/constants/index.ts`

- [ ] **Step 1: Create `src/shared/types/index.ts`**

```typescript
export type Result<T, E = Error> =
  | { ok: true; value: T }
  | { ok: false; error: E };

export function success<T>(value: T): Result<T> {
  return { ok: true, value };
}

export function failure<E = Error>(error: E): Result<never, E> {
  return { ok: false, error };
}
```

- [ ] **Step 2: Create `src/shared/utils/index.ts`**

```typescript
export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString("es-ES", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
```

- [ ] **Step 3: Create `src/shared/constants/index.ts`**

```typescript
export const APP_NAME = "Claudia";

export const DATA_SOURCE = {
  MOCK: "mock",
  API: "api",
} as const;

export type DataSourceType =
  (typeof DATA_SOURCE)[keyof typeof DATA_SOURCE];
```

---

### Task 3: Users Module — Domain Layer (Entity + Repository Interface)

**Files:**
- Create: `src/modules/users/domain/entities/user.ts`
- Create: `src/modules/users/domain/repositories/user-repository.ts`

- [ ] **Step 1: Create `src/modules/users/domain/entities/user.ts`**

```typescript
export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
}
```

- [ ] **Step 2: Create `src/modules/users/domain/repositories/user-repository.ts`**

```typescript
import type { User } from "../entities/user";
import type { Result } from "@shared/types";

export interface UserRepository {
  getById(id: number): Promise<Result<User>>;
}
```

---

### Task 4: Users Module — Application Layer (Use Case + Spec)

**Files:**
- Create: `src/modules/users/application/use-cases/get-user-details.ts`
- Create: `src/modules/users/application/use-cases/get-user-details.spec.ts`

- [ ] **Step 1: Write the failing test `get-user-details.spec.ts`**

```typescript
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
```

- [ ] **Step 2: Run test to verify it fails**

```bash
cd /home/jrpaladines/dev/claudia && npx vitest run src/modules/users/application/use-cases/get-user-details.spec.ts 2>&1
```

Expected: FAIL — `GetUserDetails` not defined.

- [ ] **Step 3: Implement `get-user-details.ts`**

```typescript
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
```

- [ ] **Step 4: Run test to verify it passes**

```bash
cd /home/jrpaladines/dev/claudia && npx vitest run src/modules/users/application/use-cases/get-user-details.spec.ts 2>&1
```

Expected: 4 tests PASS.

---

### Task 5: Users Module — Infrastructure Layer (DTOs, Mappers, DataSources)

**Files:**
- Create: `src/modules/users/infrastructure/dtos/user-dto.ts`
- Create: `src/modules/users/infrastructure/mappers/user-mapper.ts`
- Create: `src/modules/users/infrastructure/mappers/user-mapper.spec.ts`
- Create: `src/modules/users/infrastructure/datasources/user-data-source.ts`
- Create: `src/modules/users/infrastructure/datasources/mock-user-data-source.ts`
- Create: `src/modules/users/infrastructure/datasources/api-user-data-source.ts`

- [ ] **Step 1: Create `user-dto.ts`**

```typescript
export interface UserDTO {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
  address?: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
  };
  company?: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}
```

- [ ] **Step 2: Create `user-mapper.spec.ts` (test first)**

```typescript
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
```

- [ ] **Step 3: Run mapper test to verify it fails**

```bash
cd /home/jrpaladines/dev/claudia && npx vitest run src/modules/users/infrastructure/mappers/user-mapper.spec.ts 2>&1
```

Expected: FAIL — `UserMapper` not defined.

- [ ] **Step 4: Implement `user-mapper.ts`**

```typescript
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
```

- [ ] **Step 5: Run mapper test to verify it passes**

```bash
cd /home/jrpaladines/dev/claudia && npx vitest run src/modules/users/infrastructure/mappers/user-mapper.spec.ts 2>&1
```

Expected: 2 tests PASS.

- [ ] **Step 6: Create `user-data-source.ts` (interface)**

```typescript
import type { UserDTO } from "../dtos/user-dto";
import type { Result } from "@shared/types";

export interface UserDataSource {
  getById(id: number): Promise<Result<UserDTO>>;
}
```

- [ ] **Step 7: Create `mock-user-data-source.ts`**

```typescript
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
```

- [ ] **Step 8: Create `api-user-data-source.ts`**

```typescript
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
```

---

### Task 6: Users Module — Repository Implementation

**Files:**
- Create: `src/modules/users/infrastructure/repositories/user-repository-impl.ts`

- [ ] **Step 1: Create `user-repository-impl.ts`**

```typescript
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
```

---

### Task 7: Users Module — Presentation Layer (Components + Hook)

**Files:**
- Create: `src/modules/users/presentation/hooks/use-user-details.ts`
- Create: `src/modules/users/presentation/components/user-details-card.tsx`
- Create: `src/modules/users/presentation/components/user-details-container.tsx`

- [ ] **Step 1: Create `use-user-details.ts`**

```typescript
"use client";

import { useState, useCallback } from "react";
import type { User } from "../../domain/entities/user";
import type { GetUserDetails } from "../../application/use-cases/get-user-details";

interface UseUserDetailsReturn {
  user: User | null;
  loading: boolean;
  error: string | null;
  fetchUser: (id: number) => Promise<void>;
}

export function useUserDetails(
  getUserDetails: GetUserDetails
): UseUserDetailsReturn {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchUser = useCallback(
    async (id: number) => {
      setLoading(true);
      setError(null);
      const result = await getUserDetails.execute(id);
      if (result.ok) {
        setUser(result.value);
      } else {
        setError(result.error.message);
      }
      setLoading(false);
    },
    [getUserDetails]
  );

  return { user, loading, error, fetchUser };
}
```

- [ ] **Step 2: Create `user-details-card.tsx`**

```typescript
import type { User } from "../../domain/entities/user";

interface UserDetailsCardProps {
  user: User;
}

export function UserDetailsCard({ user }: UserDetailsCardProps) {
  return (
    <div className="rounded-lg border bg-white p-6 shadow-sm">
      <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
      <dl className="mt-4 space-y-2 text-sm text-gray-600">
        <div>
          <dt className="inline font-medium">Email: </dt>
          <dd className="inline">{user.email}</dd>
        </div>
        <div>
          <dt className="inline font-medium">Phone: </dt>
          <dd className="inline">{user.phone}</dd>
        </div>
        <div>
          <dt className="inline font-medium">Website: </dt>
          <dd className="inline">{user.website}</dd>
        </div>
      </dl>
    </div>
  );
}
```

- [ ] **Step 3: Create `user-details-container.tsx`**

```typescript
"use client";

import { useEffect } from "react";
import { useUserDetails } from "../hooks/use-user-details";
import { UserDetailsCard } from "./user-details-card";
import type { GetUserDetails } from "../../application/use-cases/get-user-details";

interface UserDetailsContainerProps {
  userId: number;
  getUserDetails: GetUserDetails;
}

export function UserDetailsContainer({
  userId,
  getUserDetails,
}: UserDetailsContainerProps) {
  const { user, loading, error, fetchUser } = useUserDetails(getUserDetails);

  useEffect(() => {
    fetchUser(userId);
  }, [userId, fetchUser]);

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-lg border border-red-200 bg-red-50 p-4 text-red-700">
        {error}
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return <UserDetailsCard user={user} />;
}
```

---

### Task 8: Auth Module — Domain + Application (Skeleton)

**Files:**
- Create: `src/modules/auth/domain/entities/session.ts`
- Create: `src/modules/auth/domain/repositories/auth-repository.ts`
- Create: `src/modules/auth/application/use-cases/login.ts`
- Create: `src/modules/auth/application/use-cases/logout.ts`

- [ ] **Step 1: Create `session.ts`**

```typescript
import type { User } from "@modules/users/domain/entities/user";

export interface Session {
  token: string;
  user: User;
  expiresAt: Date;
}
```

- [ ] **Step 2: Create `auth-repository.ts`**

```typescript
import type { Session } from "../entities/session";
import type { Result } from "@shared/types";

export interface AuthRepository {
  login(email: string, password: string): Promise<Result<Session>>;
  logout(token: string): Promise<Result<void>>;
}
```

- [ ] **Step 3: Create `login.ts`**

```typescript
import type { AuthRepository } from "../../domain/repositories/auth-repository";
import type { Session } from "../../domain/entities/session";
import type { Result } from "@shared/types";

export class Login {
  constructor(private readonly authRepository: AuthRepository) {}

  async execute(email: string, password: string): Promise<Result<Session>> {
    return this.authRepository.login(email, password);
  }
}
```

- [ ] **Step 4: Create `logout.ts`**

```typescript
import type { AuthRepository } from "../../domain/repositories/auth-repository";
import type { Result } from "@shared/types";

export class Logout {
  constructor(private readonly authRepository: AuthRepository) {}

  async execute(token: string): Promise<Result<void>> {
    return this.authRepository.logout(token);
  }
}
```

---

### Task 9: Auth Module — Infrastructure (Skeleton)

**Files:**
- Create: `src/modules/auth/infrastructure/datasources/auth-data-source.ts`
- Create: `src/modules/auth/infrastructure/datasources/mock-auth-data-source.ts`

- [ ] **Step 1: Create `auth-data-source.ts`**

```typescript
import type { Session } from "../../domain/entities/session";
import type { Result } from "@shared/types";

export interface AuthDataSource {
  login(email: string, password: string): Promise<Result<Session>>;
  logout(token: string): Promise<Result<void>>;
}
```

- [ ] **Step 2: Create `mock-auth-data-source.ts`**

```typescript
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
```

---

### Task 10: Atomic Design — Atoms (Button)

**Files:**
- Create: `src/components/atoms/button.tsx`
- Create: `src/components/atoms/button.spec.tsx`

- [ ] **Step 1: Write the failing test `button.spec.tsx`**

```typescript
import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Button } from "./button";

describe("Button", () => {
  it("renders with default variant and size", () => {
    render(<Button>Click me</Button>);

    const button = screen.getByRole("button", { name: "Click me" });
    expect(button).toBeInTheDocument();
    expect(button.className).toContain("bg-blue-600");
  });

  it("renders secondary variant", () => {
    render(<Button variant="secondary">Cancel</Button>);

    const button = screen.getByRole("button", { name: "Cancel" });
    expect(button.className).toContain("bg-gray-200");
  });

  it("renders outline variant", () => {
    render(<Button variant="outline">Outline</Button>);

    const button = screen.getByRole("button", { name: "Outline" });
    expect(button.className).toContain("border-gray-300");
  });

  it("renders small size", () => {
    render(<Button size="sm">Small</Button>);

    const button = screen.getByRole("button", { name: "Small" });
    expect(button.className).toContain("text-sm");
  });

  it("handles click events", async () => {
    const onClick = vi.fn();
    const user = userEvent.setup();

    render(<Button onClick={onClick}>Click me</Button>);

    await user.click(screen.getByRole("button", { name: "Click me" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("applies disabled state", () => {
    render(<Button disabled>Disabled</Button>);

    const button = screen.getByRole("button", { name: "Disabled" });
    expect(button).toBeDisabled();
  });

  it("renders with loading spinner", () => {
    render(<Button loading>Saving</Button>);

    expect(
      screen.getByRole("button", { name: /saving/i })
    ).toBeDisabled();
    const spinner = screen.getByRole("button", { name: /saving/i })
      .querySelector("svg");
    expect(spinner).toBeInTheDocument();
  });

  it("merges custom className", () => {
    render(<Button className="custom-class">Custom</Button>);

    const button = screen.getByRole("button", { name: "Custom" });
    expect(button.className).toContain("custom-class");
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
cd /home/jrpaladines/dev/claudia && npx vitest run src/components/atoms/button.spec.tsx 2>&1
```

Expected: FAIL — `Button` not defined or module not found.

- [ ] **Step 3: Implement `button.tsx`**

```typescript
import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "outline";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  children: ReactNode;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500",
  secondary:
    "bg-gray-200 text-gray-900 hover:bg-gray-300 focus:ring-gray-400",
  outline:
    "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 focus:ring-blue-500",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-base",
  lg: "px-6 py-3 text-lg",
};

export function Button({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2 rounded-md font-medium
        transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2
        disabled:cursor-not-allowed disabled:opacity-50
        ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {loading && (
        <svg
          className="h-4 w-4 animate-spin"
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
          />
        </svg>
      )}
      {children}
    </button>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
cd /home/jrpaladines/dev/claudia && npx vitest run src/components/atoms/button.spec.tsx 2>&1
```

Expected: 7 tests PASS (one may fail due to `userEvent` async — adjust if needed).

- [ ] **Step 5: Install `@testing-library/user-event` if missing**

```bash
cd /home/jrpaladines/dev/claudia && npm install -D @testing-library/user-event 2>&1
```

---

### Task 11: Atomic Design — Atoms (Input, Label, Badge, Spinner)

**Files:**
- Create: `src/components/atoms/input.tsx`
- Create: `src/components/atoms/input.spec.tsx`
- Create: `src/components/atoms/label.tsx`
- Create: `src/components/atoms/badge.tsx`
- Create: `src/components/atoms/spinner.tsx`

- [ ] **Step 1: Write the failing test `input.spec.tsx`**

```typescript
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Input } from "./input";

describe("Input", () => {
  it("renders an input element", () => {
    render(<Input placeholder="Enter text" />);
    expect(screen.getByPlaceholderText("Enter text")).toBeInTheDocument();
  });

  it("applies error styles when hasError is true", () => {
    render(<Input hasError placeholder="Error input" />);
    const input = screen.getByPlaceholderText("Error input");
    expect(input.className).toContain("border-red-500");
  });

  it("merges custom className", () => {
    render(<Input className="w-full" placeholder="Custom" />);
    const input = screen.getByPlaceholderText("Custom");
    expect(input.className).toContain("w-full");
  });

  it("supports disabled state", () => {
    render(<Input disabled placeholder="Disabled" />);
    expect(screen.getByPlaceholderText("Disabled")).toBeDisabled();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

```bash
cd /home/jrpaladines/dev/claudia && npx vitest run src/components/atoms/input.spec.tsx 2>&1
```

Expected: FAIL.

- [ ] **Step 3: Implement `input.tsx`**

```typescript
import type { InputHTMLAttributes } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
}

export function Input({
  hasError = false,
  className = "",
  ...props
}: InputProps) {
  return (
    <input
      className={`w-full rounded-md border px-3 py-2 text-gray-900 placeholder-gray-400
        transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
        disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-500
        ${hasError ? "border-red-500 focus:ring-red-500" : "border-gray-300"}
        ${className}`}
      {...props}
    />
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
cd /home/jrpaladines/dev/claudia && npx vitest run src/components/atoms/input.spec.tsx 2>&1
```

Expected: 4 tests PASS.

- [ ] **Step 5: Create `label.tsx`**

```typescript
import type { LabelHTMLAttributes, ReactNode } from "react";

interface LabelProps extends LabelHTMLAttributes<HTMLLabelElement> {
  children: ReactNode;
}

export function Label({ children, className = "", ...props }: LabelProps) {
  return (
    <label
      className={`block text-sm font-medium text-gray-700 ${className}`}
      {...props}
    >
      {children}
    </label>
  );
}
```

- [ ] **Step 6: Create `badge.tsx`**

```typescript
import type { ReactNode } from "react";

type BadgeVariant = "default" | "success" | "warning" | "error";

interface BadgeProps {
  variant?: BadgeVariant;
  children: ReactNode;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: "bg-gray-100 text-gray-800",
  success: "bg-green-100 text-green-800",
  warning: "bg-yellow-100 text-yellow-800",
  error: "bg-red-100 text-red-800",
};

export function Badge({ variant = "default", children }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium
        ${variantStyles[variant]}`}
    >
      {children}
    </span>
  );
}
```

- [ ] **Step 7: Create `spinner.tsx`**

```typescript
interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeMap = { sm: "h-4 w-4", md: "h-8 w-8", lg: "h-12 w-12" };

export function Spinner({ size = "md", className = "" }: SpinnerProps) {
  return (
    <div
      role="status"
      aria-label="Loading"
      className={`animate-spin rounded-full border-4 border-gray-200 border-t-blue-600
        ${sizeMap[size]} ${className}`}
    />
  );
}
```

---

### Task 12: Atomic Design — Molecules (FormField)

**Files:**
- Create: `src/components/molecules/form-field.tsx`

- [ ] **Step 1: Create `form-field.tsx`**

```typescript
import type { InputHTMLAttributes } from "react";
import { Label } from "../atoms/label";
import { Input } from "../atoms/input";

interface FormFieldProps
  extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  id: string;
}

export function FormField({
  label,
  error,
  id,
  ...inputProps
}: FormFieldProps) {
  return (
    <div className="space-y-1">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} hasError={!!error} {...inputProps} />
      {error && (
        <p className="text-sm text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
```

---

### Task 13: App Router — Layout, Page, and Global Styles

**Files:**
- Create: `src/app/globals.css`
- Create: `src/app/layout.tsx`
- Create: `src/app/page.tsx`

- [ ] **Step 1: Create `globals.css`**

```css
@import "tailwindcss";
```

- [ ] **Step 2: Create `layout.tsx`**

```typescript
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Claudia — Clean Architecture Boilerplate",
  description:
    "Next.js starter with Clean Architecture, Atomic Design, and TDD",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-gray-50 antialiased">
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Step 3: Create `page.tsx` (Composition Root)**

```typescript
import { MockUserDataSource } from "@/modules/users/infrastructure/datasources/mock-user-data-source";
import { UserRepositoryImpl } from "@/modules/users/infrastructure/repositories/user-repository-impl";
import { GetUserDetails } from "@/modules/users/application/use-cases/get-user-details";
import { UserDetailsContainer } from "@/modules/users/presentation/components/user-details-container";
import { Button } from "@/components/atoms/button";

export default function HomePage() {
  // Composition Root: wire up dependencies here
  const dataSource = new MockUserDataSource();
  const repository = new UserRepositoryImpl(dataSource);
  const getUserDetails = new GetUserDetails(repository);

  return (
    <main className="mx-auto max-w-2xl px-4 py-16">
      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">
          Claudia Boilerplate
        </h1>
        <p className="mt-2 text-gray-600">
          Next.js + Clean Architecture + Atomic Design + TDD
        </p>
      </header>

      <section className="mb-8">
        <h2 className="mb-4 text-xl font-semibold text-gray-800">
          User Details Demo
        </h2>
        <UserDetailsContainer
          userId={1}
          getUserDetails={getUserDetails}
        />
      </section>

      <section>
        <h2 className="mb-4 text-xl font-semibold text-gray-800">
          Atomic Design Demo
        </h2>
        <div className="flex flex-wrap gap-2">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button disabled>Disabled</Button>
          <Button loading>Saving</Button>
        </div>
      </section>
    </main>
  );
}
```

---

### Task 14: Run All Tests & Verify Green

- [ ] **Step 1: Run the full test suite**

```bash
cd /home/jrpaladines/dev/claudia && npx vitest run 2>&1
```

Expected: All tests PASS. At minimum:
- `get-user-details.spec.ts` — 4 tests
- `user-mapper.spec.ts` — 2 tests
- `button.spec.tsx` — 7 tests
- `input.spec.tsx` — 4 tests
- Total: 17+ tests PASS

- [ ] **Step 2: Verify the dev server starts**

```bash
cd /home/jrpaladines/dev/claudia && timeout 10 npx next dev --port 3000 2>&1 || true
```

Expected: Next.js dev server starts without errors.

---

### Task 15: Create README.md

**Files:**
- Create: `README.md`

- [ ] **Step 1: Create `README.md`**

```markdown
# Claudia — Next.js Clean Architecture Boilerplate

Starter boilerplate for Next.js projects using **Clean Architecture**, **Atomic Design**, and **TDD**. Designed to be forked and customized per project.

## Tech Stack

- **Next.js 16.2.6** — App Router, TypeScript
- **Tailwind CSS 4** — Utility-first styling
- **Vitest** — Fast unit testing
- **React Testing Library** — UI component testing

## Quick Start

```bash
# Fork & clone
git clone <your-fork-url> my-new-project
cd my-new-project

# Install dependencies
npm install

# Start dev server
npm run dev

# Run tests (TDD mode)
npm run test:watch
```

## Project Structure

```
src/
├── modules/           # Clean Architecture modules
│   ├── users/         # Full demo module
│   │   ├── domain/          # Entities + Repository interfaces
│   │   ├── application/     # Use Case implementations
│   │   ├── infrastructure/  # DataSources, DTOs, Mappers, Repo Impl
│   │   └── presentation/    # UI components + hooks
│   └── auth/          # Skeleton module
├── components/        # Atomic Design (business-agnostic)
│   ├── atoms/         # Button, Input, Label, Badge, Spinner
│   ├── molecules/     # FormField
│   ├── organisms/     # (extend here)
│   └── templates/     # (extend here)
├── shared/            # Types, utils, constants (shared across modules)
└── app/               # Next.js App Router (Composition Root)
```

## Architecture: Clean Architecture

This project follows Clean Architecture with strict dependency rules. Each module has four layers:

```
domain → application ← infrastructure
                ↓
           presentation
```

### Dependency Rules

| Layer | CAN import from | CANNOT import from |
|-------|----------------|-------------------|
| `domain/` | `shared/` | `application/`, `infrastructure/`, `presentation/`, `app/` |
| `application/` | `domain/`, `shared/` | `infrastructure/`, `presentation/`, `app/` |
| `infrastructure/` | `domain/` (interfaces only), `shared/` | `application/`, `presentation/`, `app/` |
| `presentation/` | `application/`, `domain/` (types), `components/`, `shared/` | `infrastructure/`, `app/` |
| `components/` | `shared/` | Any `modules/`, `app/` |

### Data Flow

```
Page (app/ - Composition Root)
  → Container (presentation/)
    → Use Case (application/)
      → Repository Interface (domain/)
        → Repository Implementation (infrastructure/)
          → DataSource → DTO → Mapper → Entity (domain/)
```

### Composition Root

Dependencies are wired in `app/` pages (or layout). This is the ONLY place where infrastructure is instantiated:

```tsx
const dataSource = new MockUserDataSource();
const repository = new UserRepositoryImpl(dataSource);
const useCase = new GetUserDetails(repository);
```

### Switching DataSources

Change the DataSource in the Composition Root to switch between mock and API:

```tsx
// Use real API
const dataSource = new ApiUserDataSource();

// Use mock data (default)
const dataSource = new MockUserDataSource();
```

## Adding a New Module

1. Create the module directory: `src/modules/my-module/`
2. Define entities in `domain/entities/`
3. Define repository interfaces in `domain/repositories/`
4. Implement use cases in `application/use-cases/` (write tests FIRST)
5. Implement DataSources, DTOs, Mappers in `infrastructure/`
6. Implement the repository in `infrastructure/repositories/`
7. Create UI components and hooks in `presentation/`
8. Wire everything in the Composition Root (`app/`)

## Testing (TDD)

```bash
# Watch mode (recommended for TDD)
npm run test:watch

# Single run
npm test

# With coverage
npm run test:coverage
```

### Testing Strategy

| Layer | What to test | Tool |
|-------|-------------|------|
| `domain/` | Entity rules | Vitest |
| `application/` | Use cases with mocked repos | Vitest + mocks |
| `infrastructure/` | Mappers, DTOs, DataSources | Vitest |
| `presentation/` | UI components + hooks | React Testing Library |
| `components/` | Atomic Design components | React Testing Library |

## License

MIT — use freely for any project.
```

---

### Task 16: Final Verification & Cleanup

- [ ] **Step 1: Run full test suite one final time**

```bash
cd /home/jrpaladines/dev/claudia && npx vitest run 2>&1
```

Expected: All tests PASS.

- [ ] **Step 2: Verify project structure is complete**

```bash
cd /home/jrpaladines/dev/claudia && find src -type f | sort
```

Expected: All files from the file structure map exist.

- [ ] **Step 3: Verify TypeScript compilation**

```bash
cd /home/jrpaladines/dev/claudia && npx tsc --noEmit 2>&1 | head -20
```

Expected: No TypeScript errors.

- [ ] **Step 4: Verify build**

```bash
cd /home/jrpaladines/dev/claudia && npx next build 2>&1 | tail -10
```

Expected: Build succeeds.
