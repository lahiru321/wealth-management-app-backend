# Step 10: Start server and test health endpoint

We started the server and verified the health endpoint response.

## Start the server

```bash
npm start
```

Expected console log:

```
[backend] listening on port 4000 (env: development)
```

## Test the endpoint

- URL: `http://localhost:4000/api/health`
- Example (curl):

```bash
curl -s http://localhost:4000/api/health
```

Expected JSON response structure:

```json
{
  "status": "ok",
  "service": "backend",
  "version": "1.0.0",
  "uptimeSec": 123,
  "timestamp": "2025-01-01T00:00:00.000Z"
}
```

## Notes

- If you see `404` for `/favicon.ico`, that's expected for browser requests and not an error with the API.
- If the port is busy, change `PORT` in `.env` or stop the process using the port.













