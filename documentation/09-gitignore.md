# Step 09: Configure .gitignore

We added a `.gitignore` to prevent committing transient or sensitive files.

## File: `.gitignore`

Ignored items:
- `node_modules/` (installed dependencies)
- `.env` (environment variables)
- `logs/`, `*.log` (log files)
- `npm-debug.log*` (npm debug logs)

## Rationale

- Keeps the repository clean and secure.
- Prevents accidental leakage of secrets from `.env`.













