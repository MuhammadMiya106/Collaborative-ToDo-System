# Collaborative To-Do List Management System

A full-stack task management application where users can register, log in, and manage their personal tasks.

## Features

- User registration and login
- JWT authentication
- Protected dashboard
- Create, view, edit, and delete tasks
- Mark tasks as completed
- Save tasks in MongoDB
- Frontend and backend API integration

## Technologies Used

- React.js
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- CSS

## Project Structure

```text
Collaborative-ToDo-System/
├── frontend/
├── backend/
├── docs/
├── README.md
└── .gitignore
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Collaborative-ToDo-System
```

### 2. Start the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/collaborative_todo
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d
CLIENT_ORIGIN=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

### 3. Start the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL shown in your terminal, usually:

```text
http://localhost:5173
```

## Database

The application uses MongoDB to store user accounts and tasks. Make sure MongoDB is running before starting the backend.

## Security

- Passwords are securely hashed.
- JWT authentication protects user routes.
- Environment variables store sensitive configuration.
- Users can access their own protected task data.

## Author

Muhammad Miya

## License

This project was developed for academic purposes.