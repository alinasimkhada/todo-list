# To-Do List REST API

## Project Description

The To-Do List REST API is a backend application that allows users to create, retrieve, update, and delete tasks. It is developed using Node.js, Express.js, MongoDB, and Mongoose.

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- Postman

## Installation and Setup

### 1. Clone the Repository

Clone or download the project from GitHub and open the project folder in VS Code.

### 2. Install Dependencies

Run the following command in the terminal:

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root project folder and add:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/todo_list_db
```

The `MONGO_URI` connects the application to the local MongoDB database named `todo_list_db`.

**Note:** Do not upload your `.env` file to GitHub because it contains environment configuration.

### 4. Start MongoDB

Make sure MongoDB is installed and running on your computer.

### 5. Start the Server

Run the development server:

```bash
npm run dev
```

If the connection is successful, the terminal displays:

```text
MongoDB connected successfully
Server running on http://localhost:5000
```

The API is now available at:

`http://localhost:5000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/tasks` | Create a new task |
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks/:id` | Retrieve a task by ID |
| PUT | `/api/tasks/:id` | Update an existing task |
| DELETE | `/api/tasks/:id` | Delete a task |

## Task Filtering

The API supports filtering tasks by completion status.

- Completed tasks: `GET /api/tasks?completed=true`
- Incomplete tasks: `GET /api/tasks?completed=false`

## Task Data Structure

Each task contains the following fields:

- `_id`: Automatically generated unique task ID.
- `title`: Required task title (maximum 100 characters).
- `description`: Optional task description.
- `isCompleted`: Boolean value that defaults to `false`.
- `dueDate`: Optional task due date.
- `createdAt`: Automatically generated creation date.
- `updatedAt`: Automatically updated modification date.

## Database

MongoDB is used to store task information, while Mongoose manages the database connection and defines the task schema.

The database is named `todo_list_db`, and the `tasks` collection is created automatically when the first task is added.

## Testing

All API endpoints were tested using Postman. The tests included creating, retrieving, updating, and deleting tasks, as well as filtering tasks by completion status.

The exported Postman collection is included in the project folder for testing the API requests.