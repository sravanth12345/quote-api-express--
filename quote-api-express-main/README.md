# Quote API with Rate Limiting

A RESTful API that provides random inspirational quotes with IP-based rate limiting.

## Table of Contents
- [Features](#features)
- [Setup Instructions](#setup-instructions)
- [API Endpoints](#api-endpoints)
- [Testing](#testing)
- [Example Requests](#example-requests)
- [Rate Limiting](#rate-limiting)
- [Design Decisions](#design-decisions)
- [Assumptions](#assumptions)

## Features

- Get random inspirational quotes
- IP-based rate limiting (5 requests per minute)
- Swagger API documentation
- Request logging
- Health check endpoint

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation

1. Clone the repository:
   ```bash
   git clone [https://github.com/yourusername/quote-api-express.git](https://github.com/yourusername/quote-api-express.git)
   cd quote-api-express

2. Install dependencies:
   ```bash
   npm install
   
  

## Run locally
```bash
npm install
npm start
```
Visit: [http://localhost:3000/api/quote](http://localhost:3000/api/quote)  
Swagger docs: [http://localhost:3000/api-docs](http://localhost:3000/api-docs)

## Development
```bash
npm run dev
```

The server will start on:
http://localhost:3000


API Endpoints
Get Random Quote
URL: GET /api/quote
Description: Returns a random inspirational quote
Rate Limit: 5 requests per minute per IP

//////////////////////////////////
In postman to get random quote 
  GET :  http://localhost:3000/api/quote

//////////////////////////////////

Postman Collection
Import the following JSON into Postman:
```
{
  "info": {
    "name": "Quote API",
    "schema": "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  "item": [
    {
      "name": "Get Random Quote",
      "request": {
        "method": "GET",
        "header": [],
        "url": "http://localhost:3000/api/quote"
      }
    },
    {
      "name": "Health Check",
      "request": {
        "method": "GET",
        "header": [],
        "url": "http://localhost:3000/health"
      }
    }
  ]
} ```