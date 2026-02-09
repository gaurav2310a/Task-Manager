# Task Management Backend

A RESTful API backend for task management with authentication, role-based access control, pagination, and search functionality.

## Features

- **Authentication**: JWT-based authentication with login and registration
- **Role-based Access Control**: Admin and User roles with different permissions
- **Task Management**: Complete CRUD operations for tasks
- **Pagination**: Efficient pagination for task lists
- **Search**: Full-text search in task titles and descriptions
- **Validation**: Comprehensive input validation
- **Error Handling**: Centralized error handling with proper HTTP status codes

## Tech Stack

- Node.js
- Express.js
- MongoDB with Mongoose
- JWT (JSON Web Tokens)
- bcryptjs for password hashing
- express-validator for input validation

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get current user profile (protected)

### Tasks
- `GET /api/tasks` - Get all tasks with pagination and search (protected)
- `POST /api/tasks` - Create a new task (protected)
- `GET /api/tasks/:id` - Get a single task (protected)
- `PUT /api/tasks/:id` - Update a task (protected)
- `DELETE /api/tasks/:id` - Delete a task (protected)
- `GET /api/tasks/stats` - Get task statistics (protected)

## Query Parameters for Tasks

### Pagination
- `page` - Page number (default: 1)
- `limit` - Number of tasks per page (default: 10)

### Search and Filters
- `search` - Search in title and description
- `status` - Filter by status (Pending, In Progress, Completed)

### Sorting
- `sortBy` - Field to sort by (default: createdAt)
- `sortOrder` - Sort order: asc or desc (default: desc)

## Role-based Access

### Admin
- Can view, create, update, and delete all tasks
- Can view all users' tasks

### User
- Can view, create, update, and delete only their own tasks
- Cannot access other users' tasks

## Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file with the following variables:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/task-management
   JWT_SECRET=your-super-secret-jwt-key
   JWT_EXPIRE=7d
   ```

4. Start the server:
   ```bash
   npm run dev
   # or
   npm start
   ```

## Project Structure

```
backend/
├── controllers/
│   ├── authController.js
│   └── taskController.js
├── middleware/
│   ├── auth.js
│   └── errorHandler.js
├── models/
│   ├── User.js
│   └── Task.js
├── routes/
│   ├── auth.js
│   └── tasks.js
├── utils/
│   └── jwt.js
├── .env
├── package.json
├── server.js
└── README.md
```

## Error Handling

The API uses consistent error responses with proper HTTP status codes:

```json
{
  "success": false,
  "message": "Error description",
  "errors": [] // Validation errors if applicable
}
```

## Security Features

- Password hashing with bcryptjs
- JWT token authentication
- Input validation and sanitization
- CORS configuration
- Protection against common web vulnerabilities
