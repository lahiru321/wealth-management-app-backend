# Step 13: MongoDB Atlas Integration with Mongoose

We integrated MongoDB Atlas with Mongoose to create a comprehensive financial data management system with four independent tables for income, assets, liabilities, and credit cards.

## Overview

The MongoDB integration provides:
- **MongoDB Atlas Connection** with proper error handling and reconnection logic
- **Four Financial Models** with proper validation and field types
- **Complete CRUD Operations** for all models
- **RESTful API Endpoints** for all financial data
- **Data Validation** with Mongoose schemas
- **Virtual Fields** for formatted display values

## Dependencies Added

```bash
npm install mongoose
```

## Database Configuration

### Connection Setup (`src/config/database.js`)

- **Connection Options**: Optimized for production with connection pooling
- **Error Handling**: Comprehensive error handling and reconnection logic
- **Graceful Shutdown**: Proper cleanup on application termination
- **Environment Awareness**: Different configurations for dev/prod

### Environment Variables

Add to your `.env` file:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database_name?retryWrites=true&w=majority
```

## Data Models

### 1. Income Model (`src/models/Income.js`)

**Fields:**
- `incomeSource` (String, required) - Source of income
- `amount` (Number, required) - Income amount (min: 0)
- `interestRate` (Number, required) - Interest rate percentage (0-100%)

**Validation:**
- Required fields validation
- Number validation with min/max constraints
- String length limits

**Virtual Fields:**
- `formattedAmount` - Currency formatted amount
- `formattedInterestRate` - Percentage formatted rate

### 2. Asset Model (`src/models/Asset.js`)

**Fields:**
- `name` (String, required) - Asset name
- `assetType` (String, required) - Enum: Real Estate, Stocks, Bonds, Mutual Funds, Savings Account, Checking Account, CD, Crypto, Precious Metals, Other
- `currentValue` (Number, required) - Current asset value (min: 0)
- `interestRate` (Number, required) - Interest rate percentage (0-100%)

**Validation:**
- Enum validation for asset types
- Number validation with constraints
- Required field validation

**Virtual Fields:**
- `formattedCurrentValue` - Currency formatted value
- `formattedInterestRate` - Percentage formatted rate

### 3. Liability Model (`src/models/Liability.js`)

**Fields:**
- `name` (String, required) - Liability name
- `type` (String, required) - Enum: Mortgage, Auto Loan, Personal Loan, Student Loan, Business Loan, Home Equity Loan, Line of Credit, Other
- `balance` (Number, required) - Outstanding balance (min: 0)
- `rate` (Number, required) - Interest rate percentage (0-100%)

**Validation:**
- Enum validation for liability types
- Number validation with constraints
- Required field validation

**Virtual Fields:**
- `formattedBalance` - Currency formatted balance
- `formattedRate` - Percentage formatted rate

### 4. Credit Card Model (`src/models/CreditCard.js`)

**Fields:**
- `name` (String, required) - Credit card name
- `balance` (Number, required) - Current balance (min: 0)
- `apr` (Number, required) - Annual Percentage Rate (0-100%)
- `creditLimit` (Number, required) - Credit limit (min: 0)

**Validation:**
- Number validation with constraints
- Required field validation

**Virtual Fields:**
- `formattedBalance` - Currency formatted balance
- `formattedAPR` - Percentage formatted APR
- `formattedCreditLimit` - Currency formatted limit
- `availableCredit` - Calculated available credit
- `formattedAvailableCredit` - Currency formatted available credit
- `creditUtilization` - Credit utilization percentage

## API Endpoints

### Income Endpoints

- `GET /api/incomes` - Get all income records
- `GET /api/incomes/:id` - Get single income record
- `POST /api/incomes` - Create new income record
- `PUT /api/incomes/:id` - Update income record
- `DELETE /api/incomes/:id` - Delete income record

### Asset Endpoints

- `GET /api/assets` - Get all asset records
- `GET /api/assets/:id` - Get single asset record
- `POST /api/assets` - Create new asset record
- `PUT /api/assets/:id` - Update asset record
- `DELETE /api/assets/:id` - Delete asset record

### Liability Endpoints

- `GET /api/liabilities` - Get all liability records
- `GET /api/liabilities/:id` - Get single liability record
- `POST /api/liabilities` - Create new liability record
- `PUT /api/liabilities/:id` - Update liability record
- `DELETE /api/liabilities/:id` - Delete liability record

### Credit Card Endpoints

- `GET /api/credit-cards` - Get all credit card records
- `GET /api/credit-cards/:id` - Get single credit card record
- `POST /api/credit-cards` - Create new credit card record
- `PUT /api/credit-cards/:id` - Update credit card record
- `DELETE /api/credit-cards/:id` - Delete credit card record

## Request/Response Examples

### Create Income Record

**Request:**
```bash
POST /api/incomes
Content-Type: application/json

{
  "incomeSource": "Salary",
  "amount": 5000,
  "interestRate": 0
}
```

**Response:**
```json
{
  "success": true,
  "message": "Income record created successfully",
  "data": {
    "_id": "64f8a1b2c3d4e5f6a7b8c9d0",
    "incomeSource": "Salary",
    "amount": 5000,
    "interestRate": 0,
    "formattedAmount": "$5,000.00",
    "formattedInterestRate": "0%",
    "createdAt": "2025-01-01T00:00:00.000Z",
    "updatedAt": "2025-01-01T00:00:00.000Z"
  }
}
```

### Create Asset Record

**Request:**
```bash
POST /api/assets
Content-Type: application/json

{
  "name": "Savings Account",
  "assetType": "Savings Account",
  "currentValue": 25000,
  "interestRate": 2.5
}
```

**Response:**
```json
{
  "success": true,
  "message": "Asset record created successfully",
  "data": {
    "_id": "64f8a1b2c3d4e5f6a7b8c9d1",
    "name": "Savings Account",
    "assetType": "Savings Account",
    "currentValue": 25000,
    "interestRate": 2.5,
    "formattedCurrentValue": "$25,000.00",
    "formattedInterestRate": "2.5%",
    "createdAt": "2025-01-01T00:00:00.000Z",
    "updatedAt": "2025-01-01T00:00:00.000Z"
  }
}
```

### Create Liability Record

**Request:**
```bash
POST /api/liabilities
Content-Type: application/json

{
  "name": "Home Mortgage",
  "type": "Mortgage",
  "balance": 200000,
  "rate": 3.5
}
```

**Response:**
```json
{
  "success": true,
  "message": "Liability record created successfully",
  "data": {
    "_id": "64f8a1b2c3d4e5f6a7b8c9d2",
    "name": "Home Mortgage",
    "type": "Mortgage",
    "balance": 200000,
    "rate": 3.5,
    "formattedBalance": "$200,000.00",
    "formattedRate": "3.5%",
    "createdAt": "2025-01-01T00:00:00.000Z",
    "updatedAt": "2025-01-01T00:00:00.000Z"
  }
}
```

### Create Credit Card Record

**Request:**
```bash
POST /api/credit-cards
Content-Type: application/json

{
  "name": "Chase Freedom",
  "balance": 1500,
  "apr": 18.99,
  "creditLimit": 10000
}
```

**Response:**
```json
{
  "success": true,
  "message": "Credit card record created successfully",
  "data": {
    "_id": "64f8a1b2c3d4e5f6a7b8c9d3",
    "name": "Chase Freedom",
    "balance": 1500,
    "apr": 18.99,
    "creditLimit": 10000,
    "formattedBalance": "$1,500.00",
    "formattedAPR": "18.99%",
    "formattedCreditLimit": "$10,000.00",
    "availableCredit": 8500,
    "formattedAvailableCredit": "$8,500.00",
    "creditUtilization": "15.00",
    "createdAt": "2025-01-01T00:00:00.000Z",
    "updatedAt": "2025-01-01T00:00:00.000Z"
  }
}
```

## Error Handling

### Validation Errors

**Request with invalid data:**
```bash
POST /api/incomes
Content-Type: application/json

{
  "incomeSource": "",
  "amount": -100,
  "interestRate": 150
}
```

**Response:**
```json
{
  "success": false,
  "message": "Validation error",
  "errors": [
    "Income source is required",
    "Amount cannot be negative",
    "Interest rate cannot exceed 100%"
  ]
}
```

### Not Found Errors

**Request for non-existent record:**
```bash
GET /api/incomes/64f8a1b2c3d4e5f6a7b8c9d0
```

**Response:**
```json
{
  "success": false,
  "message": "Income record not found"
}
```

## Database Features

### Indexes

All models include optimized indexes for:
- Primary field searches (name, incomeSource)
- Type-based filtering (assetType, type)
- Date-based sorting (createdAt)

### Timestamps

All models automatically include:
- `createdAt` - Record creation timestamp
- `updatedAt` - Last modification timestamp

### Virtual Fields

Models include virtual fields for:
- Currency formatting
- Percentage formatting
- Calculated values (available credit, utilization)

## MongoDB Atlas Setup

### 1. Create MongoDB Atlas Account
- Sign up at [MongoDB Atlas](https://www.mongodb.com/atlas)
- Create a new cluster
- Configure network access (IP whitelist)
- Create database user

### 2. Get Connection String
- Click "Connect" on your cluster
- Choose "Connect your application"
- Copy the connection string
- Replace `<password>` with your database user password
- Replace `<dbname>` with your database name

### 3. Environment Configuration
Add the connection string to your `.env` file:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/database_name?retryWrites=true&w=majority
```

## Testing the Integration

### 1. Start the Server
```bash
npm start
```

Expected output:
```
[MongoDB] Connected to Atlas cluster: cluster0.xxxxx.mongodb.net
[MongoDB] Database: your_database_name
[MongoDB] Environment: development
[backend] listening on port 4000 (env: development)
```

### 2. Test Health Endpoint
```bash
curl http://localhost:4000/api/health
```

### 3. Test CRUD Operations
```bash
# Create income record
curl -X POST http://localhost:4000/api/incomes \
  -H "Content-Type: application/json" \
  -d '{"incomeSource":"Salary","amount":5000,"interestRate":0}'

# Get all income records
curl http://localhost:4000/api/incomes
```

## Production Considerations

### Security
- Use environment variables for connection strings
- Implement proper authentication/authorization
- Use MongoDB Atlas IP whitelisting
- Enable MongoDB Atlas encryption at rest

### Performance
- Connection pooling is configured
- Indexes are optimized for common queries
- Virtual fields are computed on-demand

### Monitoring
- MongoDB Atlas provides built-in monitoring
- Application logs include database connection status
- Health endpoint can be extended to check database connectivity

## File Structure

```
src/
├── config/
│   ├── database.js          # MongoDB connection configuration
│   ├── env.js              # Environment variables (updated)
│   ├── morgan.js           # Morgan logging configuration
│   └── logger.js           # Winston logger configuration
├── models/
│   ├── Income.js           # Income model with validation
│   ├── Asset.js            # Asset model with validation
│   ├── Liability.js        # Liability model with validation
│   └── CreditCard.js       # Credit card model with validation
├── controllers/
│   ├── incomeController.js # Income CRUD operations
│   ├── assetController.js  # Asset CRUD operations
│   ├── liabilityController.js # Liability CRUD operations
│   ├── creditCardController.js # Credit card CRUD operations
│   └── healthController.js # Health check controller
├── routes/
│   ├── incomeRoutes.js     # Income API routes
│   ├── assetRoutes.js      # Asset API routes
│   ├── liabilityRoutes.js  # Liability API routes
│   ├── creditCardRoutes.js # Credit card API routes
│   └── index.js            # Main router (updated)
├── app.js                  # Express app configuration
└── server.js               # Server setup (updated)
```

This MongoDB integration provides a robust foundation for financial data management with proper validation, error handling, and production-ready features.









