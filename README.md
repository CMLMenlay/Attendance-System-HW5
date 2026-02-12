[![Open in Codespaces](https://classroom.github.com/assets/launch-codespace-2972f46106e565e64193e422d61a12cf1da4916b45550586e14ef0a7c637dd04.svg)](https://classroom.github.com/open-in-codespaces?assignment_repo_id=22648418)
# Attendance System REST API

A minimal attendance REST API built with Node.js and Express. This application manages student check-in and check-out records using in-memory storage. In-memory data must be updated base on any transaction made following below instruction, it use seed data from `data.js` as its initial point and build up from there.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up environment variables:
   - Copy `.env.example` to `.env`:
     ```bash
     cp .env.example .env
     ```
   - Edit `.env` and set your API key:
     ```
     API_KEY=your-secret-key-here
     PORT=3000
     ```
   
   **Important**: Never commit your `.env` file to version control! It's already included in `.gitignore`.

3. Start the server:
   ```bash
   npm start
   ```

   The server will run on `http://localhost:3000` (or your configured PORT)

## API Key

All requests require an `x-api-key` header. The API key value is configured in your `.env` file.

## Endpoints

### 1. Get Attendance Data
**GET** `/attendance`

Query parameters (optional):
- `userId` - Filter by student ID
- `date` - Filter by date (format: `YYYY-MM-DD`)

Example requests:
```bash
# Get all records (replace with your actual API key from .env)
curl -H "x-api-key: my-secret-key" http://localhost:3000/attendance

# Filter by userId
curl -H "x-api-key: my-secret-key" http://localhost:3000/attendance?userId=stu001

# Filter by date
curl -H "x-api-key: my-secret-key" http://localhost:3000/attendance?date=2026-01-20

# Filter by userId and date
curl -H "x-api-key: my-secret-key" http://localhost:3000/attendance?userId=stu001&date=2026-01-20
```

### 2. Check-In
**POST** `/attendance/checkin`

Request body:
```json
{
  "userId": "stu001",
  "checkInTime": "2026-01-20T09:00:00.000Z"  // optional; uses current time if omitted
}
```

Example:
```bash
curl -X POST http://localhost:3000/attendance/checkin \
  -H "x-api-key: my-secret-key" \
  -H "Content-Type: application/json" \
  -d '{"userId":"stu005"}'
```

Response (201 Created):
```json
{
  "id": 6,
  "userId": "stu005",
  "checkInTime": "2026-01-20T14:30:45.123Z",
  "checkOutTime": null
}
```

### 3. Check-Out
**POST** `/attendance/checkout`

Request body:
```json
{
  "userId": "stu001",
  "checkOutTime": "2026-01-20T17:00:00.000Z"  // optional; uses current time if omitted
}
```

Example:
```bash
curl -X POST http://localhost:3000/attendance/checkout \
  -H "x-api-key: my-secret-key" \
  -H "Content-Type: application/json" \
  -d '{"userId":"stu005"}'
```

Response (200 OK):
```json
{
  "id": 6,
  "userId": "stu005",
  "checkInTime": "2026-01-20T14:30:45.123Z",
  "checkOutTime": "2026-01-20T14:35:10.456Z"
}
```

## Error Handling

### Missing or Invalid API Key
Returns `401 Unauthorized`:
```json
{
  "error": "permission denied"
}
```

### Missing Required Field
Returns `400 Bad Request`:
```json
{
  "error": "userId is required"
}
```

### No Open Check-In Found
Returns `404 Not Found`:
```json
{
  "error": "no open check-in for this user"
}
```

## Data Structure

Each attendance record has:
- `id` - Unique record identifier (auto-incremented)
- `userId` - Student identifier (string)
- `checkInTime` - ISO 8601 timestamp of check-in
- `checkOutTime` - ISO 8601 timestamp of check-out (null if not checked out yet)

## Seed Data

The API comes pre-populated with 5 attendance records for testing:
- stu001: Checked in/out on 2026-01-19, checked in on 2026-01-20 (not checked out)
- stu002: Checked in/out on 2026-01-19
- stu003: Checked in/out on 2026-01-20
- stu004: Checked in on 2026-01-20 (not checked out)

## Testing with Postman

1. Create a new request with the URL: `http://localhost:3000/attendance`
2. In the "Headers" tab, add: `x-api-key: <your-api-key-from-.env>`
3. For POST requests, select "raw" and "JSON" format and add your body
4. Send the request

## Running Tests

Run all tests:
```bash
npm test
```

Run individual test suites:
```bash
npm run test:1  # x-powered-by header test
npm run test:2  # GET attendance test
npm run test:3  # Check-in test
npm run test:4  # Check-out test
npm run test:5  # Invalid API key test
```

**Note**: Tests use the API key from your `.env` file automatically.

## Notes

- All timestamps are in ISO 8601 format (UTC)
- Data is stored in memory only; it will be lost when the server restarts
- Each check-in creates a new record; multiple check-ins can exist for the same user
- Check-out only updates the most recent open check-in record for a user
