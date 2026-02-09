# Task Management Frontend

A modern React frontend for the Task Management Application with authentication, role-based access control, pagination, and search functionality.

## Features

- **Authentication**: Login and registration with JWT tokens
- **Role-based UI**: Different interfaces for Admin and User roles
- **Task Management**: Complete CRUD operations for tasks
- **Real-time Search**: Search tasks by title and description
- **Pagination**: Efficient pagination for large task lists
- **Responsive Design**: Mobile-friendly interface using Tailwind CSS
- **Toast Notifications**: User-friendly feedback for all actions
- **Form Validation**: Client-side validation with error handling
- **Loading States**: Smooth user experience with loading indicators

## Tech Stack

- React 18 with Hooks
- React Router for navigation
- React Hook Form for form management
- Axios for API calls with interceptors
- React Toastify for notifications
- Tailwind CSS for styling
- Lucide React for icons

## Project Structure

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Dashboard.js
│   │   ├── Login.js
│   │   ├── Layout.js
│   │   ├── ProtectedRoute.js
│   │   ├── TaskForm.js
│   │   └── TaskStats.js
│   ├── context/
│   │   └── AuthContext.js
│   ├── App.js
│   ├── index.css
│   └── index.js
├── package.json
├── tailwind.config.js
└── README.md
```

## Key Components

### Authentication Context (`AuthContext.js`)
- Manages global authentication state
- Handles login, registration, and logout
- Configures Axios interceptors for automatic token handling
- Provides authentication methods to all components

### Dashboard (`Dashboard.js`)
- Main application interface
- Displays task statistics
- Lists tasks with search and filtering
- Handles pagination
- Manages task creation and editing

### Task Form (`TaskForm.js`)
- Modal form for creating and editing tasks
- Form validation with error handling
- Date picker for due dates
- Status selection

### Layout (`Layout.js`)
- Application header with navigation
- User information display
- Logout functionality
- Responsive design

## Features Breakdown

### Authentication Flow
1. User logs in or registers
2. JWT token is stored in localStorage
3. Token is automatically included in all API requests
4. Protected routes redirect unauthenticated users to login
5. Token expiration is handled automatically

### Role-based Access
- **Admin**: Can view and manage all tasks in the system
- **User**: Can only view and manage their own tasks
- UI elements are conditionally rendered based on user role

### Search and Filtering
- Real-time search in task titles and descriptions
- Status-based filtering (Pending, In Progress, Completed)
- Debounced search to reduce API calls
- Reset filters functionality

### Pagination
- Server-side pagination for performance
- Navigation controls with page information
- Maintains search and filter state across pages

## Installation and Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm start
   ```

3. Build for production:
   ```bash
   npm run build
   ```

## Environment Variables

Create a `.env` file in the root directory:

```
REACT_APP_API_URL=http://localhost:5000
```

## API Integration

The frontend integrates with the following backend endpoints:

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/profile` - Get user profile

### Tasks
- `GET /api/tasks` - Get tasks with pagination and search
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `GET /api/tasks/stats` - Get task statistics

## Styling

The application uses Tailwind CSS for styling with custom utility classes:

- Consistent color scheme with primary colors
- Responsive design patterns
- Custom component styles for forms, buttons, and cards
- Smooth transitions and hover effects

## Error Handling

- Global error handling through Axios interceptors
- User-friendly error messages via toast notifications
- Form validation with inline error messages
- Network error handling with retry options

## Performance Optimizations

- Debounced search to reduce API calls
- Efficient pagination to handle large datasets
- Component-level state management
- Optimized re-renders with proper dependency arrays

## Security Features

- JWT token storage in localStorage
- Automatic token inclusion in API headers
- Token expiration handling
- Protected routes implementation
- Input sanitization and validation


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
