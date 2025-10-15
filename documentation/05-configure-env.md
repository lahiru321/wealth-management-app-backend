# Step 05: Configure environment

We configured environment variables for the server using a `.env` file and a loader utility.

## Files

- `.env`
  - Example contents:
    ```env
    PORT=4001
    APP_NAME=backend
    NODE_ENV=development
    MONGODB_URI=mongodb://127.0.0.1:27017/wealth_management
    ```

- `src/config/env.js`
  - Loads `.env` via `dotenv`.
  - Provides defaults when variables are not set.
  - Exports:
    - `NODE_ENV`: defaults to `development`
    - `PORT`: defaults to `4000` (override in `.env`, currently `4001` in local dev)
    - `APP_NAME`: defaults to `backend`
    - `MONGODB_URI`: no default; required for DB connectivity

## Rationale

- Centralized environment management avoids hardcoding values.
- Defaults enable quick local development.
- Safe to extend with new variables for future features.






