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
| `AWS_REGION` | `us-east-1` | AWS Region for Bedrock |
| `AWS_ACCESS_KEY_ID` | - | AWS access key (use IAM role in prod) |
| `AWS_SECRET_ACCESS_KEY` | - | AWS secret access key |
| `BEDROCK_MODEL_ID` | `anthropic.claude-3-sonnet-20240229-v1:0` | Bedrock model ID |
| `RECO_MAX_TOKENS` | `600` | Max tokens for recommendations |
| `RECO_TEMPERATURE` | `0.3` | Sampling temperature for model |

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

### Recommendations (AWS Bedrock)

Generates general financial recommendations using AWS Bedrock (Claude 3 Sonnet) based on data stored in the database across incomes, assets, liabilities, and credit cards.

**GET** `/api/recommendations/:userId`

Notes:
- No authentication required in this app; `userId` is accepted but all stored data is considered per requirements.
- Rate limited (30 req / 5 min per IP) and cached for ~10 minutes using a hash of the aggregated profile.

Example response:
```json
{
  "summary": {
    "incomeMonthly": 5000,
    "totalAssets": 45000,
    "liquidAssets": 15000,
    "longTermAssets": 30000,
    "totalLiabilities": 200000,
    "creditUtilizationPct": 22.1,
    "debtToIncomePct": 28.4,
    "estMonthlyDebtPayments": 1100,
    "estSavingsRatePct": 78.0
  },
  "recommendations": [
    {
      "title": "Pay down highest APR balance",
      "rationale": "May reduce interest costs faster and improve cash flow.",
      "priority": "high",
      "actions": ["Allocate extra $200/mo to the highest APR card."]
    }
  ],
  "model": "anthropic.claude-3-sonnet-20240229-v1:0"
}
```

Disclaimer: This feature provides general, non-prescriptive financial suggestions and is not financial advice.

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

## Deployment: AWS Elastic Beanstalk

- Platform: Node.js 22 on Amazon Linux 2023
- Health check: load balancer queries `/` and `/api/health`
- Root route: returns 200 JSON `{ status: 'ok', service: 'wealth-management-backend' }`
- Env vars (set via `eb setenv`): `NODE_ENV`, `PORT=8080`, `APP_NAME`, `MONGODB_URI`, `AWS_REGION`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `BEDROCK_MODEL_ID`, `RECO_MAX_TOKENS`, `RECO_TEMPERATURE`
- Config files: `.ebextensions/*.config`, `.platform/nginx/conf.d/proxy.conf`, `.ebignore`

### Operational behavior changes

- Database connection failures no longer terminate the process. The app logs the error and continues serving routes that do not require DB (`GET /`, `GET /api/health`). This prevents EB health checks from failing during transient DB outages.
- Added explicit root route at `/` to return a 200 status for ELB health checks.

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
- `@aws-sdk/client-bedrock-runtime` - AWS Bedrock Runtime client
- `express-rate-limit` - Rate limiting middleware

### Development
- `nodemon` - Auto-reload during development

## License

ISC

## Documentation

See the `documentation/` directory for detailed implementation steps and configuration details.
