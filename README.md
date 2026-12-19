# To-Do List Application

## Project Description

The To-Do List Application is a full-stack web application that allows users to register, log in, and manage their personal tasks. Users can create, view, edit, complete, and delete tasks.

## Technologies Used

### Frontend
- React
- Vite
- Axios
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs

## Project Structure

```text
todo-list/
├── backend/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   └── package.json
├── .gitignore
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/alinasimkhada/todo-list 
cd todo-list
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/todo_list_db
JWT_SECRET=your_secure_secret_key
```

Replace the JWT secret with your own secure secret.

Make sure MongoDB is running, then start the backend:

```bash
npm run dev
```

The backend runs at `http://localhost:5000`.

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

## Main Features

- User registration and login
- Password hashing
- JWT-based authentication
- Protected dashboard
- Create and view personal tasks
- Edit task details
- Mark tasks as completed or pending
- Delete tasks
- Task descriptions and due dates
- Loading indicators and error messages

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Register a user |
| POST | `/api/auth/login` | Log in a user |
| GET | `/api/tasks` | Retrieve user tasks |
| POST | `/api/tasks` | Create a task |
| GET | `/api/tasks/:id` | Retrieve a task |
| PUT | `/api/tasks/:id` | Update task details |
| PATCH | `/api/tasks/:id` | Update task status |
| DELETE | `/api/tasks/:id` | Delete a task |

All task endpoints require authentication.

## Database

MongoDB stores user and task information. Mongoose manages database connections and schemas.

The database is named `todo_list_db`.

## Security

- Passwords are hashed using bcryptjs.
- JWT tokens are used for authentication.
- Protected routes restrict access to authenticated users.
- Users can access only their own tasks.
- Environment variables are kept in the `.env` file.

**Important:** Never upload `.env` or expose your JWT secret on GitHub.

## Testing

The backend API was tested using Postman. Frontend functionality was tested through the web application.

## Author

Alina Simkhada
