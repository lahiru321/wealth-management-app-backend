# Step 08: Add package scripts

We added scripts to streamline running the server in dev and prod modes.

## File: `package.json`

Scripts added:

```json
{
  "scripts": {
    "start": "node src/server.js",
    "dev": "nodemon src/server.js"
  }
}
```

## Rationale

- `npm start`: production-like run with Node.
- `npm run dev`: auto-restarts on file changes via nodemon for faster iteration.













