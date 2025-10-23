# Step 03: Install dependencies

We installed runtime and development dependencies required for an Express REST API.

Runtime dependencies:
- express (HTTP server)
- cors (CORS middleware)
- dotenv (environment configuration)
- morgan (HTTP request logging)

Dev dependencies:
- nodemon (auto-reload in development)

Commands executed:

```bash
npm install express cors dotenv morgan
npm install -D nodemon
```

Verification:
- `package.json` and `package-lock.json` list the installed packages.
- `node_modules/` created with the installed modules.

Notes (Windows):
- If using PowerShell, prefer running each install command separately rather than using `&&`.













