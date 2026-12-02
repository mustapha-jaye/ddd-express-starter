# ddd-express-starter

A domain-driven design starter for Express and TypeScript APIs.

Most Express projects start as a flat `routes/` and `controllers/` folder and turn into a tangle within a few months. This starter begins with clear layers: domain logic that knows nothing about HTTP or the database, use cases that coordinate it, and infrastructure kept at the edges.

## What's inside

- **Layered modules.** Each feature lives in `src/modules/<name>/` with `domain`, `application` and `infrastructure` folders.
- **DDD building blocks** in `src/shared/domain`: `Entity`, `AggregateRoot`, `ValueObject`, `UniqueEntityID` and domain events.
- **Explicit error handling** in `src/shared/core`: `Result`, `Either` (`left` / `right`), `Guard` and typed `UseCaseError`s, so failures are return values instead of thrown exceptions.
- **A complete auth module** as the reference example: register, activate account, login and get the current user. Email, password, phone number, name and role are modelled as self-validating value objects.
- **Infrastructure:** Sequelize (MySQL), JWT, bcrypt, CORS and Winston logging with daily log rotation. Helmet is installed and ready to add.
- **Docker:** a multi-stage `Dockerfile` with separate compose files for development, test and production.

## Structure

```text
src/
├── main.ts                      # entry point
├── modules/
│   └── auth/
│       ├── domain/              # User aggregate + value objects (Email, Password, …)
│       ├── application/
│       │   ├── repo/            # repository interface (a port)
│       │   ├── mappers/         # domain ⇄ persistence ⇄ DTO
│       │   └── use-cases/       # one folder per use case:
│       │       └── login/       #   use case, controller, DTO, errors, wiring
│       └── infrastructure/
│           └── repo/            # Sequelize implementation (an adapter)
└── shared/
    ├── core/                    # Result, Either, Guard, UseCase, AppError
    ├── domain/                  # Entity, AggregateRoot, ValueObject, events
    ├── infra/                   # Express app, base controller, Sequelize
    └── utils/                   # logger, pagination, text helpers
```

A use case looks like this:

```ts
const emailOrError = Email.create(request.email)
const passwordOrError = Password.create(request.password, false)

const result = Result.combine([emailOrError, passwordOrError])
if (result.isFailure) {
    return left(new RegisterUserErrors.InvalidParameters(result.getErrorValue()))
}
```

## Getting started

```bash
git clone https://github.com/mustapha-jaye/ddd-express-starter.git my-api
cd my-api
npm install
cp .env.template .env      # fill in DB_HOST, DB_USER, DB_PASS, DB_DEV_NAME …
npm run dev
```

| Script | What it does |
|---|---|
| `npm run dev` | Runs `src/main.ts` with nodemon |
| `npm run build` | Compiles to `lib/` |
| `npm run prod` | Builds, then runs `lib/main.js` |
| `npm test` | Jest with coverage, in watch mode |

With Docker, using `.env.development`:

```bash
docker compose -f docker-compose.dev.yml up --build
```

The production and test compose files attach to an external Docker network called `webproxy`, meant for a reverse proxy. Create it with `docker network create webproxy`, or remove the `networks` block.

## Adding a module

1. Model the domain in `modules/<name>/domain`: an aggregate, plus value objects that validate themselves in `create()`.
2. Declare a repository interface in `application/repo`.
3. Add one folder per use case in `application/use-cases`, with the use case, DTO, errors, controller and an `index.ts` that wires them together.
4. Implement the repository in `infrastructure/repo`.
5. Mount the controllers on an Express router in `shared/infra/http`.

The auth controllers are built and exported, but no routes are mounted yet. Step 5 is the first thing to do in a new project.
