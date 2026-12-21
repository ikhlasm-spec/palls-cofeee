# Deployment

This project supports a production Next.js container and a Node.js deployment with PostgreSQL. The container setup has three services: PostgreSQL, a one-shot migration job, and the web app. The app starts after migrations complete.

## Container deployment

Install Docker with Compose, then create the deployment environment file.

    Copy-Item .env.production.example .env.production

Edit .env.production and replace the example database password and matching DATABASE_URL. The URL uses the Compose service name `db` and internal port 5432. APP_PORT controls the host port and defaults to 3000. The Compose example binds the host port to localhost.

    docker compose --env-file .env.production -f compose.deploy.yaml up -d --build
    docker compose --env-file .env.production -f compose.deploy.yaml ps

Check `http://localhost:3001/api/health` when using the example APP_PORT of 3001. The health endpoint checks that the database and menu table are available.

The migration job also inserts the initial menu. Existing rows with matching IDs are preserved. Missing initial menu IDs are inserted on each deployment.

    docker compose --env-file .env.production -f compose.deploy.yaml run --rm --no-deps migrate node --import tsx scripts/seed.ts

The command above can also load missing initial menu rows manually. The PostgreSQL volume persists across container restarts.

## Node.js or managed PostgreSQL

Use Node.js 24 and pnpm 11.25.0. Supply DATABASE_URL in the deployment environment and run these steps in order.

    pnpm install --frozen-lockfile
    pnpm build
    pnpm db:migrate:deploy
    pnpm start

Run the migration step once per release before starting the new app version. Use `pnpm db:seed` only when the initial menu is wanted. The platform should route traffic to the app's configured PORT and can probe `/api/health`.

## Container image targets

The Dockerfile builds a production runtime image by default. The `migrator` target contains the migration runner and seed sources for release jobs. Both images use the same application revision.

    docker build --target runner -t pals-coffemate .
    docker build --target migrator -t pals-coffemate-migrator .

## Current scope

The application has no staff login or access-control implementation. It is intended for controlled use until that product requirement is addressed. QRIS and transfer payments remain manually confirmed.

