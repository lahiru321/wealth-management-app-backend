# Step 04: Scaffold project structure

We created the base project structure to keep concerns separated and make the API easy to extend.

## Folders

- `src/`: Application source code
  - `routes/`: Express routers grouped by domain
  - `controllers/`: Request handlers (business logic entry points)
  - `middleware/`: Express middleware (error handling, etc.)
  - `config/`: Configuration loaders and helpers

## Files created

- `src/app.js`
  - Wires global middleware: `cors`, `express.json()`, `morgan('dev')`.
  - Mounts routes under `/api`.
  - Registers 404 handler and centralized error handler.

- `src/server.js`
  - Creates HTTP server and starts listening on `PORT` from environment.
  - Logs startup info and implements graceful shutdown on `SIGINT`/`SIGTERM`.

- `src/routes/index.js`
  - Defines `GET /health` route and exports the router to be mounted at `/api`.

- `src/controllers/healthController.js`
  - Implements the health endpoint response with service name, version, uptime, and timestamp.

- `src/middleware/errorHandler.js`
  - `notFoundHandler`: returns JSON 404 for unmatched routes.
  - `errorHandler`: centralized JSON error response (includes stack in non-production).

- `src/config/env.js`
  - Loads `.env` with `dotenv` and provides defaults for `NODE_ENV`, `PORT`, and `APP_NAME`.

## Why this structure?

- Clear separation of responsibilities (routing vs. controllers vs. middleware).
- Scales to multiple resources by adding new routers/controllers.
- Centralized configuration and error handling reduce duplication.

## Next steps

- Configure environment (.env) and ensure `env.js` loads it.
- Implement additional routes/controllers as needed.













