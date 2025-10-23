# Step 06: Implement app and middleware

We created the Express app and wired global middleware, routing, and error handling.

## File: `src/app.js`

- Imports and initializes:
  - `cors()` for Cross-Origin Resource Sharing.
  - `express.json()` for JSON body parsing.
  - `morgan('dev')` for request logging.
- Mounts `routes` under `/api`.
- Registers `notFoundHandler` (404) and `errorHandler` (centralized errors).

## Why

- Consistent request logging aids debugging.
- CORS enabled for frontend-to-backend communication.
- Shared error handling yields uniform JSON errors.

## Extending

- Add custom middleware (auth, rate limiting) before routing.
- Add request validation middleware per route if needed.













