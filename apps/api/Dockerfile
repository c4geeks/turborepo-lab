FROM node:24-alpine AS base
RUN corepack enable pnpm

FROM base AS pruner
WORKDIR /app
RUN npm install -g turbo@^2
COPY . .
RUN turbo prune api --docker

FROM base AS builder
WORKDIR /app
COPY --from=pruner /app/out/json/ .
RUN pnpm install --frozen-lockfile
COPY --from=pruner /app/out/full/ .
ARG TURBO_API
ARG TURBO_TEAM
RUN --mount=type=secret,id=turbo_token \
    TURBO_TOKEN=$(cat /run/secrets/turbo_token) \
    pnpm turbo run build --filter=api
RUN pnpm deploy --legacy --filter=api --prod /prod/api

FROM node:24-alpine AS runner
WORKDIR /app
RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 api
USER api
COPY --from=builder --chown=api:nodejs /prod/api .
EXPOSE 3000
CMD ["node", "dist/server.js"]
