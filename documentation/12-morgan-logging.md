# Step 12: Enhanced Morgan Logging Implementation

We implemented a comprehensive Morgan logging system with request tracking, environment-specific configurations, and file-based log rotation for production use.

## Overview

The enhanced Morgan implementation provides:
- **Request ID tracking** with UUID v4 for each request
- **Environment-specific logging formats** (development, production, test)
- **File-based logging with rotation** for production environments
- **Error-specific logging** separate from general request logs
- **Smart request filtering** to exclude unnecessary logs

## Files Created/Modified

### New Files

- `src/config/morgan.js` - Morgan configuration and middleware creation
- `src/config/logger.js` - Winston logger with file rotation and structured logging

### Modified Files

- `src/app.js` - Enhanced with request ID middleware and dual Morgan setup
- `package.json` - Added start/dev scripts and logging dependencies

## Dependencies Added

```bash
npm install uuid@8.3.2 winston winston-daily-rotate-file
```

## Configuration Details

### Morgan Configuration (`src/config/morgan.js`)

#### Custom Tokens
- `reqId`: Request ID from UUID middleware
- `responseTimeMs`: Response time in milliseconds with 2 decimal precision
- `reqBodySize`: Request body size in bytes
- `resBodySize`: Response body size in bytes
- `error`: Safe error message token used in error log format; returns a short message if available, otherwise `-`.

#### Log Formats by Environment

**Development Format:**
```
:reqId :method :url :status :response-time ms - :res[content-length] bytes - :req[user-agent]
```

**Production Format:**
```
:reqId :remote-addr :method :url :status :responseTimeMs :reqBodySize :resBodySize :response-time ms
```

**Test Format:**
```
:method :url :status :response-time ms
```

#### Smart Request Filtering
The system automatically skips logging for:
- Health check endpoints in production (`/api/health`)
- Favicon requests (`/favicon.ico`)
- Static assets (`.css`, `.js`, `.png`, etc.)

### Winston Logger Configuration (`src/config/logger.js`)

#### Log Files (Production Only)
- `logs/combined-YYYY-MM-DD.log` - All logs (14-day retention)
- `logs/error-YYYY-MM-DD.log` - Error logs only (30-day retention)
- `logs/access-YYYY-MM-DD.log` - Morgan access logs (14-day retention)
- `logs/exceptions.log` - Uncaught exceptions
- `logs/rejections.log` - Unhandled promise rejections

#### Log Rotation Settings
- **Max file size**: 20MB
- **Date pattern**: Daily rotation (YYYY-MM-DD)
- **Retention**: 14-30 days depending on log type

## Request ID Implementation

### Middleware Integration
```javascript
// Request ID middleware - must be first
app.use((req, res, next) => {
  req.id = uuidv4();
  res.setHeader('X-Request-ID', req.id);
  next();
});
```

### Features
- **Unique ID per request**: UUID v4 format
- **Response header**: `X-Request-ID` included in all responses
- **Log correlation**: Request ID appears in all log entries
- **Request tracing**: Easy to trace requests across services

## Usage Examples

### Development Mode
```bash
npm run dev
```

**Console Output:**
```
d4d4a99f-34f5-4c02-a9b0-e726fe08bc64 GET /api/health 200 8.095 ms - 106 bytes - Mozilla/5.0 (Windows NT; Windows NT 10.0; en-US) WindowsPowerShell/5.1.19041.6328
```

### Production Mode
```bash
npm start
```

**File Output** (in `logs/` directory):
- Console: Structured JSON logs
- Files: Rotated daily with retention policies

## API Response Headers

All API responses now include:
```
X-Request-ID: d4d4a99f-34f5-4c02-a9b0-e726fe08bc64
```

## Error Logging

### Separate Error Middleware
- Only logs HTTP status codes 400+ (4xx, 5xx)
- Uses stderr stream in development
- Uses Winston stream in production
- Includes request ID for correlation

### Error Log Format
```
:reqId :method :url :status :responseTimeMs ms - ERROR: :error
```

The `:error` token is defined in `src/config/morgan.js` to prevent crashes if an error message is not present.

## Environment Variables

The logging system respects the `NODE_ENV` environment variable:
- `development`: Console logging with colors and detailed format
- `production`: File logging with JSON format and rotation
- `test`: Minimal logging format

## Monitoring and Debugging

### Request Tracing
1. Extract `X-Request-ID` from response headers
2. Search log files for the request ID
3. Trace the complete request lifecycle

### Log Analysis
```bash
# Search for specific request ID
grep "d4d4a99f-34f5-4c02-a9b0-e726fe08bc64" logs/combined-*.log

# Monitor errors in real-time
tail -f logs/error-*.log

# Check access patterns
grep "GET /api/health" logs/access-*.log
```

## Performance Considerations

### Optimizations
- **Smart skipping**: Unnecessary requests are not logged
- **Async logging**: Winston handles file I/O asynchronously
- **Log rotation**: Prevents disk space issues
- **Conditional streams**: Different streams for dev/prod

### Resource Usage
- **Memory**: Minimal impact with async logging
- **Disk**: Automatic cleanup with retention policies
- **CPU**: Efficient token processing and formatting

## Security Considerations

### Log Content
- **No sensitive data**: Request/response bodies are not logged by default
- **IP addresses**: Included in production logs for security analysis
- **User agents**: Logged for debugging and analytics

### File Permissions
- Log files are created with default system permissions
- Consider setting appropriate file permissions in production
- Ensure log directory is not web-accessible

## Troubleshooting

### Common Issues

1. **UUID Import Error**
   ```
   Error [ERR_REQUIRE_ESM]: require() of ES Module
   ```
   **Solution**: Use `uuid@8.3.2` (CommonJS compatible)

2. **Missing Logs Directory**
   ```
   ENOENT: no such file or directory, open 'logs/combined-*.log'
   ```
   **Solution**: Directory is created automatically by Winston

3. **Permission Errors**
   ```
   EACCES: permission denied, open 'logs/error-*.log'
   ```
   **Solution**: Check directory permissions and ensure write access

### Debug Mode
Set `NODE_ENV=development` to enable detailed console logging for debugging.

## Future Enhancements

### Potential Improvements
- **Log aggregation**: Integration with ELK stack or similar
- **Metrics collection**: Request timing and error rate metrics
- **Alerting**: Integration with monitoring systems
- **Custom log levels**: More granular logging control
- **Request correlation**: Cross-service request tracing

### Configuration Options
- **Custom log formats**: Environment-specific customizations
- **Additional tokens**: More request/response metadata
- **Filter customization**: Configurable request filtering rules
- **Output destinations**: Multiple log destinations (console, file, remote)

## Integration Notes

### With Existing Middleware
- Request ID middleware must be first in the middleware stack
- Morgan middleware should be after CORS and body parsing
- Error middleware should be last

### With Other Services
- Request ID can be propagated to downstream services
- Consistent logging format across microservices
- Centralized log aggregation possible

This enhanced Morgan implementation provides production-ready logging with comprehensive request tracking, making debugging and monitoring significantly easier.

