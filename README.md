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
