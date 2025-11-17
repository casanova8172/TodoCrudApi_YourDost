# Simple To-Do CRUD API

A basic Node.js + Express REST API with JSON file storage.

## Features
- GET /todos → get all todos
- POST /todos → create a todo
- PUT /todos/:id → update a todo
- DELETE /todos/:id → delete a todo
- JSON file storage (no DB)
- Input validation
- completed: true/false field

## How to Run
1. Clone the project
2. Install dependencies:
   npm install
3. Start the server:
   npm start

Server runs on http://localhost:3000

## Sample Requests (using curl)

### Create a Todo
curl -X POST http://localhost:3000/todos \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"Learn Spring Boot\"}"

### Get All Todos
curl http://localhost:3000/todos

### Update Todo
curl -X PUT http://localhost:3000/todos/12345 \
  -H "Content-Type: application/json" \
  -d "{\"completed\":true}"

### Delete Todo
curl -X DELETE http://localhost:3000/todos/12345

### Testing
checked all API in Postman

