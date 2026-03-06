# Student API - Node.js + MongoDB

This project implements a REST API using Node.js, Express, and MongoDB.
It demonstrates API fundamentals including HTTP methods, query parameters,
middleware, logging, and JWT authentication.

## Technologies Used
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Postman

## API Endpoints

### GET Students
GET /students

Returns all students.

### GET Students by Department
GET /students?department=CSE

Returns students filtered by department.

### Create Student
POST /students

Example Body:
{
 "name": "Shruti",
 "age": 21,
 "department": "CSE"
}

### Update Student
PUT /students/:id

### Delete Student
DELETE /students/:id

### Login
POST /auth/login

Example Body:
{
 "username":"admin",
 "password":"1234"
}

Returns a JWT token.

## How to Run

1. Install dependencies

npm install

2. Add .env file

MONGO_URI=your_mongodb_connection_string  
JWT_SECRET=your_secret_key

3. Start server

node server.js