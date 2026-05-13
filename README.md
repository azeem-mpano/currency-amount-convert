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

### Query Parameters

- `amount`: Numeric value to convert
- `currency`: Currency code (`usd`, `eur`, `cny`)

### Supported Currencies and Rates

- USD (United States Dollar): 1500 RWF
- EUR (Euro): 1700 RWF
- CNY (Chinese Yuan Renminbi): 2000 RWF

### Example Request

```bash
http://localhost:2000/convert?amount=50&currency=usd