# Wealth Management Backend API Documentation

## Base URL
```
http://localhost:${PORT}/api
```

Note: PORT is configurable via `.env` (currently `PORT=4001`). Replace `${PORT}` with your configured port when testing locally.

## Authentication
Currently, no authentication is required. All endpoints are publicly accessible.

## Response Format
All API responses follow a consistent format:

### Success Response
```json
{
  "success": true,
  "message": "Operation completed successfully",
  "data": { ... },
  "count": 10  // Only for list endpoints
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error message",
  "errors": ["Validation error 1", "Validation error 2"]  // Only for validation errors
}
```

## HTTP Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request (Validation Error)
- `404` - Not Found
- `500` - Internal Server Error

---

## Health Check

### GET /health
Check the health status of the API.

**Response:**
```json
{
  "status": "ok",
  "service": "backend",
  "version": "1.0.0",
  "uptimeSec": 3600,
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

---

## Income Management

### GET /incomes
Get all income records.

**Response:**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "60f7b3b3b3b3b3b3b3b3b3b3",
      "incomeSource": "Software Engineer Salary",
      "amount": 75000,
      "interestRate": 0,
      "formattedAmount": "$75,000.00",
      "formattedInterestRate": "0%",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

### GET /incomes/:id
Get a specific income record by ID.

**Parameters:**
- `id` (string, required) - MongoDB ObjectId of the income record

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "60f7b3b3b3b3b3b3b3b3b3b3",
    "incomeSource": "Software Engineer Salary",
    "amount": 75000,
    "interestRate": 0,
    "formattedAmount": "$75,000.00",
    "formattedInterestRate": "0%",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

### POST /incomes
Create a new income record.

**Request Body:**
```json
{
  "incomeSource": "Software Engineer Salary",
  "amount": 75000,
  "interestRate": 0
}
```

**Field Validation:**
- `incomeSource` (string, required) - Max 100 characters
- `amount` (number, required) - Must be >= 0
- `interestRate` (number, required) - Must be between 0 and 100

**Response:**
```json
{
  "success": true,
  "message": "Income record created successfully",
  "data": {
    "_id": "60f7b3b3b3b3b3b3b3b3b3b3",
    "incomeSource": "Software Engineer Salary",
    "amount": 75000,
    "interestRate": 0,
    "formattedAmount": "$75,000.00",
    "formattedInterestRate": "0%",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

### PUT /incomes/:id
Update an existing income record.

**Parameters:**
- `id` (string, required) - MongoDB ObjectId of the income record

**Request Body:**
```json
{
  "incomeSource": "Senior Software Engineer Salary",
  "amount": 85000,
  "interestRate": 0
}
```

**Response:**
```json
{
  "success": true,
  "message": "Income record updated successfully",
  "data": {
    "_id": "60f7b3b3b3b3b3b3b3b3b3b3",
    "incomeSource": "Senior Software Engineer Salary",
    "amount": 85000,
    "interestRate": 0,
    "formattedAmount": "$85,000.00",
    "formattedInterestRate": "0%",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T11:00:00.000Z"
  }
}
```

### DELETE /incomes/:id
Delete an income record.

**Parameters:**
- `id` (string, required) - MongoDB ObjectId of the income record

**Response:**
```json
{
  "success": true,
  "message": "Income record deleted successfully",
  "data": {
    "_id": "60f7b3b3b3b3b3b3b3b3b3b3",
    "incomeSource": "Senior Software Engineer Salary",
    "amount": 85000,
    "interestRate": 0,
    "formattedAmount": "$85,000.00",
    "formattedInterestRate": "0%",
    "createdAt": "2024-01-15T10:30:00.000Z",
    "updatedAt": "2024-01-15T11:00:00.000Z"
  }
}
```

---

## Asset Management

### GET /assets
Get all asset records.

**Response:**
```json
{
  "success": true,
  "count": 3,
  "data": [
    {
      "_id": "60f7b3b3b3b3b3b3b3b3b3b4",
      "name": "Primary Residence",
      "assetType": "Real Estate",
      "currentValue": 450000,
      "interestRate": 3.5,
      "formattedCurrentValue": "$450,000.00",
      "formattedInterestRate": "3.5%",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

### GET /assets/:id
Get a specific asset record by ID.

**Parameters:**
- `id` (string, required) - MongoDB ObjectId of the asset record

### POST /assets
Create a new asset record.

**Request Body:**
```json
{
  "name": "Primary Residence",
  "assetType": "Real Estate",
  "currentValue": 450000,
  "interestRate": 3.5
}
```

**Field Validation:**
- `name` (string, required) - Max 100 characters
- `assetType` (string, required) - Must be one of: `Real Estate`, `Stocks`, `Bonds`, `Mutual Funds`, `Savings Account`, `Checking Account`, `CD`, `Crypto`, `Precious Metals`, `Other`
- `currentValue` (number, required) - Must be >= 0
- `interestRate` (number, required) - Must be between 0 and 100

### PUT /assets/:id
Update an existing asset record.

**Parameters:**
- `id` (string, required) - MongoDB ObjectId of the asset record

### DELETE /assets/:id
Delete an asset record.

**Parameters:**
- `id` (string, required) - MongoDB ObjectId of the asset record

---

## Liability Management

### GET /liabilities
Get all liability records.

**Response:**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "60f7b3b3b3b3b3b3b3b3b3b5",
      "name": "Home Mortgage",
      "type": "Mortgage",
      "balance": 320000,
      "rate": 3.5,
      "formattedBalance": "$320,000.00",
      "formattedRate": "3.5%",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

### GET /liabilities/:id
Get a specific liability record by ID.

**Parameters:**
- `id` (string, required) - MongoDB ObjectId of the liability record

### POST /liabilities
Create a new liability record.

**Request Body:**
```json
{
  "name": "Home Mortgage",
  "type": "Mortgage",
  "balance": 320000,
  "rate": 3.5
}
```

**Field Validation:**
- `name` (string, required) - Max 100 characters
- `type` (string, required) - Must be one of: `Mortgage`, `Auto Loan`, `Personal Loan`, `Student Loan`, `Business Loan`, `Home Equity Loan`, `Line of Credit`, `Other`
- `balance` (number, required) - Must be >= 0
- `rate` (number, required) - Must be between 0 and 100

### PUT /liabilities/:id
Update an existing liability record.

**Parameters:**
- `id` (string, required) - MongoDB ObjectId of the liability record

### DELETE /liabilities/:id
Delete a liability record.

**Parameters:**
- `id` (string, required) - MongoDB ObjectId of the liability record

---

## Credit Card Management

### GET /credit-cards
Get all credit card records.

**Response:**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "60f7b3b3b3b3b3b3b3b3b3b6",
      "name": "Chase Sapphire Preferred",
      "balance": 2500,
      "apr": 18.99,
      "creditLimit": 15000,
      "formattedBalance": "$2,500.00",
      "formattedAPR": "18.99%",
      "formattedCreditLimit": "$15,000.00",
      "availableCredit": 12500,
      "formattedAvailableCredit": "$12,500.00",
      "creditUtilization": "16.67",
      "createdAt": "2024-01-15T10:30:00.000Z",
      "updatedAt": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

### GET /credit-cards/:id
Get a specific credit card record by ID.

**Parameters:**
- `id` (string, required) - MongoDB ObjectId of the credit card record

### POST /credit-cards
Create a new credit card record.

**Request Body:**
```json
{
  "name": "Chase Sapphire Preferred",
  "balance": 2500,
  "apr": 18.99,
  "creditLimit": 15000
}
```

**Field Validation:**
- `name` (string, required) - Max 100 characters
- `balance` (number, required) - Must be >= 0
- `apr` (number, required) - Must be between 0 and 100
- `creditLimit` (number, required) - Must be >= 0

**Computed Fields:**
- `availableCredit` - Automatically calculated as `creditLimit - balance`
- `creditUtilization` - Automatically calculated as `(balance / creditLimit) * 100`

### PUT /credit-cards/:id
Update an existing credit card record.

**Parameters:**
- `id` (string, required) - MongoDB ObjectId of the credit card record

### DELETE /credit-cards/:id
Delete a credit card record.

**Parameters:**
- `id` (string, required) - MongoDB ObjectId of the credit card record

---

## Error Handling

### Validation Errors (400)
When validation fails, the API returns detailed error messages:

```json
{
  "success": false,
  "message": "Validation error",
  "errors": [
    "Income source is required",
    "Amount must be a valid number",
    "Interest rate cannot exceed 100%"
  ]
}
```

### Not Found Errors (404)
When a resource is not found:

```json
{
  "success": false,
  "message": "Income record not found"
}
```

### Server Errors (500)
For unexpected server errors:

```json
{
  "success": false,
  "message": "Error fetching income records",
  "error": "Database connection failed"
}
```

---

## Example Usage

### Using cURL

**Create a new income record:**
```bash
curl -X POST http://localhost:${PORT}/api/incomes \
  -H "Content-Type: application/json" \
  -d '{
    "incomeSource": "Software Engineer Salary",
    "amount": 75000,
    "interestRate": 0
  }'
```

**Get all assets:**
```bash
curl http://localhost:${PORT}/api/assets
```

**Update a liability:**
```bash
curl -X PUT http://localhost:${PORT}/api/liabilities/60f7b3b3b3b3b3b3b3b3b3b5 \
  -H "Content-Type: application/json" \
  -d '{
    "balance": 300000
  }'
```

### Using JavaScript (Fetch API)

**Create a new credit card:**
```javascript
const response = await fetch(`http://localhost:${PORT}/api/credit-cards`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    name: 'Chase Sapphire Preferred',
    balance: 2500,
    apr: 18.99,
    creditLimit: 15000
  })
});

const data = await response.json();
console.log(data);
```

---

## Notes

1. **Timestamps**: All records include `createdAt` and `updatedAt` timestamps in ISO 8601 format.

2. **Virtual Fields**: All models include formatted virtual fields for better display (e.g., `formattedAmount`, `formattedInterestRate`).

3. **Sorting**: List endpoints return records sorted by creation date (newest first).

4. **Validation**: All numeric fields are validated to ensure they are finite numbers and within acceptable ranges.

5. **MongoDB ObjectIds**: All `_id` fields are MongoDB ObjectIds in string format.

6. **CORS**: The API supports Cross-Origin Resource Sharing (CORS) for web applications.

7. **Request IDs**: Each request includes a unique `X-Request-ID` header for tracking purposes.

8. **Logging**: All requests are logged using Morgan middleware for monitoring and debugging.
