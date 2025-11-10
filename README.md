# Task Manager — Clean Architecture + App Router + Drizzle + Next-Auth

## 1) Project Structure

```

app/
  layout.tsx
  page.tsx
  (task)/
    actions/ <-- All the server actions for Task
  page.tsx
  api/
    auth/[...nextauth]/route.ts
src/
  core/ ← Domain Layer
    entities/
      Task.ts
      User.ts
    ports/
      repositories-interface.ts
    usecases/ <-- Use cases for the entities
      tasks/
        create-task.ts
        update-task.ts
        delete-task.ts
        list-tasks.ts
      auth/
      compotition.ts <--- The "composition root" with DI for each use cases
  adapters/
    db/
      schema.ts
      client.ts
lib/
  auth.ts
components/ ← Presentation UI

```

## 2) Technical Choices

| Concern                                | Why                                                                   |
| -------------------------------------- | --------------------------------------------------------------------- |
| **Clean Architecture**                 | Separation of domain/business logic (pure TS) from framework/DB code. |
| **Drizzle ORM (Postgres)**             | Type-safe SQL. Migration in code. Zero Prisma client overhead.        |
| **Next-Auth (Credentials Provider)**   | Simple email/password login + stable RSC integration.                 |
| **Next.js App Router + React 19**      | Server Components by default → less client JS shipped.                |
| **Server Actions as Composition Root** | Provides DI boundary: usecases → repository instance.                 |
| **Unit tests only in Domain layer**    | Domain should not rely on framework. Easy to test.                    |
| **Dockerized Postgres**                | Zero local setup; consistent environment for dev.                     |

## 3) Running the App

> you only need docker — no global Postgres needed

### Run the command

```

docker compose up

```

### Wait for the docker done to run, and access the http://localhost:3000

## 4) Video (GIF)

![alt text](docs/video-preview.gif)

### 5) Scalability

This architecture scales horizontally with new features.

Because the Domain (entities + use cases) is isolated from framework details, we can introduce new concepts — for example `Project`, `UserProfile`, `Team`, `Label`, etc — by:

- defining the **Entity** in `core/entities`
- defining the **Use Cases** in `core/usecases`
- defining the **Repository interface** in `core/repositories`
- providing a concrete implementation in `adapters/...` (Drizzle layer)
- wiring the dependency in the composition root (`src/actions/...`, `src/core/composition`)

There is no need to refactor existing modules — we only **add new slices**.

Clean Architecture forces growth by addition, not modification.
