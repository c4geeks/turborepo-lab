# turborepo-lab

Companion repo for the ComputingForGeeks Turborepo series. A backend-flavored pnpm workspace monorepo managed by [Turborepo](https://turborepo.dev): a Fastify JSON API, a queue-consumer worker, and shared internal packages.

Articles in the series:

1. [Set Up a Production-Grade Monorepo with Turborepo and pnpm](https://computingforgeeks.com/setup-monorepo-turborepo-pnpm/)
2. Self-Host a Turborepo Remote Cache with Docker Compose and MinIO (coming soon)
3. Turborepo Docker Builds: turbo prune, Multi-Stage Images, and CI Caching (coming soon)

## Layout

```
apps/
  api/        Fastify JSON API (TypeScript)
  worker/     queue-consumer style Node service
packages/
  config/     shared tsconfig base
  db/         in-memory job store standing in for a real database
  logger/     structured JSON logger
```

## Usage

```bash
corepack enable pnpm
pnpm install
pnpm exec turbo run build
pnpm exec turbo run test
```

Tested with Node.js 24 LTS, pnpm 11, and Turborepo 2.10.

## License

MIT
