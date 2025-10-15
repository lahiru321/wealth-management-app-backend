# Step 07: Add health route and controller

We added a health check endpoint to verify the service is up and responding.

## Files

- `src/routes/index.js`
  - Registers `GET /health` on the router (mounted under `/api`).
- `src/controllers/healthController.js`
  - Implements `getHealth` to return:
    - `status` ("ok"), `service` (from `package.json` name), `version`, `uptimeSec`, `timestamp`.

## Usage

- URL: `http://localhost:${PORT}/api/health`
- Note: PORT is configurable via `.env` (current default example uses `4001`).
- Purpose: readiness/liveness style check during development and for simple monitoring.

## Extending

- Include DB connectivity checks or downstream service pings if needed.






