
# Node.js Login and Logout API

This is a simple RESTful API using Node.js, Express, MongoDB, and Mongoose to manage user authentication with login and logout functionality.

## Installation

1. Clone the repository.
2. Run `npm install` to install all dependencies.

## Usage

1. Start the server with `node server.js`.
2. Use Postman or any other tool to test the API.

### Routes

- **POST /api/auth/login**: Login and receive a JWT token.
  - Request body: `{ "username": "your_username", "password": "your_password" }`
  - Response: `{ "token": "jwt_token_here" }`

- **POST /api/auth/logout**: Logout and destroy the session.
  - Response: `{ "message": "Logged out successfully" }`

## Dependencies

- express
- mongoose
- bcryptjs
- express-session
- jsonwebtoken
