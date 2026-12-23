# Product CRUD API

A REST API built with Express.js using in-memory storage.

## Run
    npm install
    npm start

## Test
    npm test

## Endpoints
| Method | Route         | Description       |
|--------|---------------|-------------------|
| POST   | /products     | Create a product  |
| GET    | /products     | Get all products  |
| GET    | /products/:id | Get one product   |
| PUT    | /products/:id | Update a product  |
| DELETE | /products/:id | Delete a product  |

## Sample body
    { "name": "hard disk", "price": 500, "description": "14-inch" }