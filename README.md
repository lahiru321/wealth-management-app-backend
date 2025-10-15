# Backend API

A robust Express.js REST API with enhanced logging, request tracking, and production-ready features.

## Features

- **Express.js** REST API framework
- **MongoDB Atlas Integration** with Mongoose ODM
- **Financial Data Management** with four independent tables (Income, Assets, Liabilities, Credit Cards)
- **Enhanced Morgan Logging** with request ID tracking and file rotation
- **CORS** enabled for cross-origin requests
- **Environment Configuration** with dotenv
- **Centralized Error Handling** with JSON responses
- **Health Check Endpoint** for monitoring
- **Request ID Tracking** with UUID v4
- **File-based Logging** with daily rotation (production)
- **Graceful Shutdown** handling

## Requirements

- Node.js 18+
- npm

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment:**
   Create a `.env` file in the root directory:
   ```env
   PORT=4000
   APP_NAME=backend
   NODE_ENV=development
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database_name?retryWrites=true&w=majority
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Start production server:**
   ```bash
   npm start
   ```

## Project Structure

```
backend/
├── src/
│   ├── app.js                 # Express app configuration
│   ├── server.js             # HTTP server setup
│   ├── config/
│   │   ├── env.js            # Environment configuration
│   │   ├── database.js       # MongoDB connection configuration
│   │   ├── morgan.js         # Morgan logging configuration
│   │   └── logger.js         # Winston logger with file rotation
│   ├── models/
│   │   ├── Income.js         # Income model
│   │   ├── Asset.js          # Asset model
│   │   ├── Liability.js      # Liability model
│   │   └── CreditCard.js     # Credit card model
│   ├── controllers/
│   │   ├── healthController.js # Health check controller
│   │   ├── incomeController.js # Income CRUD operations
│   │   ├── assetController.js  # Asset CRUD operations
│   │   ├── liabilityController.js # Liability CRUD operations
│   │   └── creditCardController.js # Credit card CRUD operations
│   ├── middleware/
│   │   └── errorHandler.js   # Error handling middleware
│   └── routes/
│       ├── index.js          # Main API routes
│       ├── incomeRoutes.js   # Income API routes
│       ├── assetRoutes.js    # Asset API routes
│       ├── liabilityRoutes.js # Liability API routes
│       └── creditCardRoutes.js # Credit card API routes
├── logs/                     # Log files (production)
├── documentation/            # Project documentation
├── package.json
└── README.md
```

## Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with auto-reload
- `npm test` - Run tests (placeholder)

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `4000` | Server port |
| `APP_NAME` | `backend` | Application name |
| `NODE_ENV` | `development` | Environment mode |
| `MONGODB_URI` | - | MongoDB Atlas connection string |

## API Endpoints

### Health Check

**GET** `/api/health`

Returns the service status and metadata.

**Response:**
```json
{
  "status": "ok",
  "service": "backend",
  "version": "1.0.0",
  "uptimeSec": 123,
  "timestamp": "2025-01-01T00:00:00.000Z"
}
```

**Response Headers:**
```
X-Request-ID: d4d4a99f-34f5-4c02-a9b0-e726fe08bc64
```

### Financial Data Endpoints

#### Income Management
- `GET /api/incomes` - Get all income records
- `GET /api/incomes/:id` - Get single income record
- `POST /api/incomes` - Create new income record
- `PUT /api/incomes/:id` - Update income record
- `DELETE /api/incomes/:id` - Delete income record

#### Asset Management
- `GET /api/assets` - Get all asset records
- `GET /api/assets/:id` - Get single asset record
- `POST /api/assets` - Create new asset record
- `PUT /api/assets/:id` - Update asset record
- `DELETE /api/assets/:id` - Delete asset record

#### Liability Management
- `GET /api/liabilities` - Get all liability records
- `GET /api/liabilities/:id` - Get single liability record
- `POST /api/liabilities` - Create new liability record
- `PUT /api/liabilities/:id` - Update liability record
- `DELETE /api/liabilities/:id` - Delete liability record

#### Credit Card Management
- `GET /api/credit-cards` - Get all credit card records
- `GET /api/credit-cards/:id` - Get single credit card record
- `POST /api/credit-cards` - Create new credit card record
- `PUT /api/credit-cards/:id` - Update credit card record
- `DELETE /api/credit-cards/:id` - Delete credit card record

## Enhanced Logging

### Request Tracking

Every request receives a unique UUID v4 identifier that:
- Appears in all log entries
- Is returned in the `X-Request-ID` response header
- Enables request tracing across services

### Log Formats

**Development Mode:**
```
d4d4a99f-34f5-4c02-a9b0-e726fe08bc64 GET /api/health 200 8.095 ms - 106 bytes - Mozilla/5.0...
```

**Production Mode:**
- Console: Structured JSON logs
- Files: Daily rotated logs in `logs/` directory
  - `combined-YYYY-MM-DD.log` - All logs (14-day retention)
  - `error-YYYY-MM-DD.log` - Error logs (30-day retention)
  - `access-YYYY-MM-DD.log` - Access logs (14-day retention)

### Log Features

- **Smart Filtering**: Excludes health checks, favicon, and static assets
- **Error Separation**: 4xx/5xx responses logged separately
- **File Rotation**: Automatic daily rotation with size limits
- **Retention Policies**: Automatic cleanup of old log files
- **Exception Handling**: Uncaught exceptions and rejections logged

## Development

### Logging in Development

- Colored console output
- Detailed request information
- Real-time request tracking
- User agent and response size logging

### Debugging

Use the request ID from response headers to trace requests:

```bash
# Search logs for specific request
grep "d4d4a99f-34f5-4c02-a9b0-e726fe08bc64" logs/combined-*.log

# Monitor errors in real-time
tail -f logs/error-*.log
```

## Production Considerations

### Log Management

- Log files are automatically rotated daily
- Old files are cleaned up based on retention policies
- Log directory should have appropriate permissions
- Consider log aggregation for distributed systems

### Security

- No sensitive data logged by default
- IP addresses included for security analysis
- Log files should not be web-accessible
- Consider log encryption for sensitive environments

### Monitoring

- Health endpoint for basic monitoring
- Request ID correlation for distributed tracing
- Error rate monitoring via error logs
- Performance monitoring via response time logs

## Error Handling

All errors return consistent JSON responses:

```json
{
  "error": {
    "message": "Error description",
    "status": 400
  }
}
```

- 404 errors for unmatched routes
- Centralized error handling
- Stack traces in development mode only
- Request ID included in error logs

## Extending the API

### Adding New Routes

1. Create controller in `src/controllers/`
2. Add route in `src/routes/index.js`
3. Implement proper error handling
4. Add request validation if needed

### Adding Middleware

1. Create middleware in `src/middleware/`
2. Import and use in `src/app.js`
3. Consider request ID propagation
4. Add appropriate logging

## Dependencies

### Runtime
- `express` - Web framework
- `cors` - Cross-origin resource sharing
- `dotenv` - Environment configuration
- `mongoose` - MongoDB object modeling
- `morgan` - HTTP request logging
- `uuid` - Request ID generation
- `winston` - Logging framework
- `winston-daily-rotate-file` - Log rotation

### Development
- `nodemon` - Auto-reload during development

## License

ISC

## Documentation

See the `documentation/` directory for detailed implementation steps and configuration details.
