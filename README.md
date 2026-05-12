# Currency Conversion API Homework

This project demonstrates building the same Currency Conversion API using two different approaches: Node.js built-in HTTP module and Express.js framework.

## Project Structure

- `http-server.js`: Server implementation using Node.js built-in `http` module
- `express-server.js`: Server implementation using Express.js
- `validation.js`: Validation middleware for Express server
- `package.json`: Project dependencies and scripts

## API Specification

### Endpoint: GET /convert

Converts a given amount from specified currency to RWF (Rwandan Franc).

#### Query Parameters
- `amount`: Numeric value to convert
- `currency`: Currency code (usd, eur, cny)

#### Supported Currencies and Rates
- USD (United States Dollar): 1500 RWF
- EUR (Euro): 1700 RWF
- CNY (Chinese Yuan Renminbi): 2000 RWF

#### Example Request
```
http://localhost:2000/convert?amount=50&currency=usd
```

#### Example Response
```json
{
  "input": {
    "amount": 50,
    "currency": "usd"
  },
  "convertedAmount": 75000,
  "unit": "RWF"
}
```

#### Error Responses
- 400 Bad Request: Invalid or missing parameters
- 404 Not Found: Invalid endpoint

## Setup and Running

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run HTTP server:
   ```bash
   npm run start:http
   # or
   node http-server.js
   ```

3. Run Express server:
   ```bash
   npm run start:express
   # or
   node express-server.js
   ```

Both servers run on port 2000. Make sure to stop one before starting the other.

## Testing

You can test the API using curl or a browser:

```bash
curl "http://localhost:2000/convert?amount=100&currency=eur"
```

## Homework Requirements

- **Part 1**: Built using only Node.js built-in modules
- **Part 2**: Built using Express.js with separate validation middleware