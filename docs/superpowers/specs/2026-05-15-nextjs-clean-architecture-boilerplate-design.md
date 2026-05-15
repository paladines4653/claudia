# Next.js Clean Architecture Boilerplate — Design Spec (Optimized)

**Date:** 2026-05-15  
**Status:** Approved  
**Purpose:** Create a reusable Next.js starter boilerplate with Clean Architecture, TDD, and Atomic Design for forking into new projects.

---

## 1. Technology Stack

- **Framework:** Next.js 16.2.6 (App Router, TypeScript)
- **Styling:** Tailwind CSS
- **Testing:** Vitest + React Testing Library
- **Package Manager:** npm

---

## 2. Project Structure

```
src/
├── modules/
│   ├── users/
│   │   ├── domain/
│   │   │   ├── entities/
│   │   │   └── repositories/      # Repository Interfaces (Contracts)
│   │   ├── application/
│   │   │   └── use-cases/         # Application logic & Use Case implementations
│   │   ├── infrastructure/
│   │   │   ├── datasources/
│   │   │   ├── dtos/
│   │   │   ├── mappers/
│   │   │   └── repositories/      # Implementation of domain repositories
│   │   └── presentation/
│   │       ├── components/        # Business-specific UI components
│   │       └── hooks/
│   └── auth/
│       ├── domain/
│       ├── application/
│       ├── infrastructure/
│       └── presentation/
├── components/                    # Design System (Business-Agnostic)
│   ├── atoms/
│   ├── molecules/
│   ├── organisms/
│   └── templates/
├── shared/
│   ├── types/
│   ├── utils/
│   └── constants/
└── app/                           # Next.js App Router (Composition Root)
```

---

## 3. Clean Architecture Layers & Dependency Rules

### Layers per module

| Layer | Purpose | Depends on |
|-------|---------|------------|
| `domain/` | Entities, Value Objects, and Repository Interfaces. Pure enterprise logic, 100% framework-agnostic. | Only `shared/` |
| `application/` | Use Cases implementation. Orchestrates domain state and flow. | `domain/`, `shared/` |
| `infrastructure/` | DataSource implementations (API, Mock), DTOs, Mappers, and Repository Implementations. | `domain/` (interfaces only), `shared/` |
| `presentation/` | Business UI components, hooks, and local state for this specific module. | `application/`, `domain/` (types/entities only), `components/` (Atomic Design), `shared/` |
| `app/` | Next.js App Router pages. Acts as the **Composition Root** (injects infrastructure into application use cases). | All modules, `components/` |

### Forbidden dependencies

- `domain/` MUST NOT import from `application/`, `infrastructure/`, `presentation/`, `app/`
- `application/` MUST NOT import from `infrastructure/`, `presentation/`, `app/`
- `infrastructure/` MUST NOT import from `application/`, `presentation/`, `app/`
- `presentation/` MUST NOT import from `infrastructure/`, `app/`
- `components/` (Atomic Design) MUST NOT import from `modules/` or `app/`

---

## 4. Data Flow & Dependency Injection (GetUserDetails example)

To avoid tight coupling, dependencies are instantiated at the **Composition Root** (`app/` level or a dedicated injector) and passed down:

```
Page (app/ - Composition Root instantiates ApiUserDataSource & UserRepositoryImpl)
  → UserDetailsContainer (presentation/ - receives the Use Case via props or custom provider)
    → GetUserDetailsUseCase (application/)
      → UserRepository interface (domain/repositories/)
        → UserRepositoryImpl (infrastructure/repositories/)
          → DataSource (MockUserDataSource or ApiUserDataSource)
            → UserDTO → UserMapper → User Entity (domain/)
```

---

## 5. Atomic Design System

| Level | Examples | Dependencies |
|-------|----------|--------------|
| **Atoms** | `Button`, `Input`, `Label`, `Badge` | Only `shared/` |
| **Molecules** | `FormField` (Label+Input+Error) | Only `atoms/` |
| **Organisms** | `Navbar`, `Sidebar`, `LoginForm` | `atoms/`, `molecules/` |
| **Templates** | `DashboardLayout`, `AuthLayout` | `atoms/`, `molecules/`, `organisms/` |

---

## 6. Testing Strategy (TDD)

### Tooling
- **Vitest** — Main test runner (Fast Red-Green-Refactor cycles)
- **React Testing Library** — UI component and integration tests
- **Native Vitest mocks** (`vi.fn()`) — Isolate Use Cases from real infrastructure

### Test placement & scope

| Layer | What to test | Tool |
|------|--------------|-------------|
| `domain/` | Entities and domain rules validations | Vitest |
| `application/` | Use Cases behavior using Mocked Repositories | Vitest + Mocks |
| `infrastructure/` | Mappers, DTO parsing, and DataSource error handling | Vitest |
| `presentation/` | Module UI components interaction & hooks behavior | React Testing Library |
| `components/` | Global Atomic Design components (Agnostic rendering) | React Testing Library |

---

## 7. Demo Modules

### users module

- **Entity:** `User` (id, name, email, phone, website)
- **Use Case:** `GetUserDetails(userId)` — fetches user by ID
- **DataSources:** `MockUserDataSource` (default), `ApiUserDataSource` (JSONPlaceholder)
- **Presentation:** `UserDetailsContainer`, `UserDetailsCard`

### auth module (skeleton)

- **Entity:** `Session` (token, user, expiresAt)
- **Use Case:** `Login`, `Logout` (implemented as stubs)
- **DataSources:** `MockAuthDataSource`

---

## 8. Deliverables Checklist

- [ ] Project initialization with Next.js 16.2.6, TypeScript, Tailwind
- [ ] All directory structure created
- [ ] `tsconfig.json` optimized for Next.js
- [ ] `vitest.config.ts` with React Testing Library setup
- [ ] `tailwind.config.ts` configured
- [ ] `users` module — full implementation (domain → app → infrastructure → presentation)
- [ ] `auth` module — skeleton structure
- [ ] Atomic Design components: at least 2 atoms (`Button`, `Input`) with tests
- [ ] Use case test (`GetUserDetails`) with Vitest mocks
- [ ] Component test for one atom with React Testing Library
- [ ] `README.md` with architecture docs, dependency rules, and TDD workflow
