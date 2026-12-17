Student Task Manager

1. Project Overview

Student Task Manager is a MERN stack web application designed to help students organise and manage their academic tasks. Users can add, edit, complete, and delete tasks through a simple and user-friendly interface.

2. Key Features

- Add tasks with a title and description.
- View all saved tasks.
- Edit existing tasks.
- Mark tasks as completed or pending.
- Delete tasks.
- Store tasks in MongoDB so they remain available after refreshing the page.

3. Technologies Used

- Frontend: React.js, HTML, CSS
- Backend: Node.js, Express.js
- Database: MongoDB Atlas
- ODM: Mongoose
- HTTP Client: Axios
- Development Tools: Visual Studio Code, Git, GitHub

4. Project Structure

student-task-manager/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
├── server/
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── tasks.js
│   ├── server.js
│   └── package.json
└── .gitignore

5. Application Components

- App.jsx: Manages the user interface, task form, task list, and user interactions.
- App.css: Provides styling for the application.
- Task.js: Defines the MongoDB task schema using Mongoose.
- tasks.js: Handles the task API operations, including creating, retrieving, updating, and deleting tasks.
- server.js: Configures the Express server, middleware, database connection, and API routes.

6. Installation and Setup

Clone the repository:

git clone https://github.com/varshinikoluguri/student-task-manager-mern.git

Navigate to the project folder:

cd student-task-manager-mern

Install frontend dependencies:

cd client
npm install

Install backend dependencies:

cd ../server
npm install

7. Environment Configuration

Create a ".env" file inside the "server" folder.

Add the following configuration:

MONGO_URI=your_mongodb_connection_string
PORT=5000

Replace the placeholder with your own MongoDB Atlas connection string. Never upload your actual database password or ".env" file to GitHub.

8. Running the Application

Start the backend in one terminal:

cd server
node server.js

Start the frontend in another terminal:

cd client
npm run dev

Open the local frontend URL shown in the terminal, usually:

"http://localhost:5173"

9. API Endpoints, Code0 Activities and Demo

API Endpoints

Method| Endpoint| Purpose
GET| "/api/tasks"| Retrieve all tasks
POST| "/api/tasks"| Create a new task
PUT| "/api/tasks/:id"| Update an existing task or its completion status
DELETE| "/api/tasks/:id"| Delete a task

Code0 Activity Documentation

The following activities were performed using the CodeZero AI extension in Visual Studio Code to understand and review the Student Task Manager project. The activities were explanation and review tasks; no code modifications were requested.

Activity 1: Project Structure and API Explanation

- Explained the project folder structure.
- Reviewed the purpose of the client, server, models, and routes folders.
- Explained the task API endpoints.

Activity 2: Database Model Explanation

- Examined the Mongoose Task model.
- Explained the fields, data types, default values, and timestamps.

Activity 3: Frontend Component Explanation

- Reviewed how App.jsx manages application state.
- Explained useState, useEffect, Axios communication, and task handlers.

Activity 4: Backend Server Explanation

- Examined the Express server setup.
- Explained CORS, express.json(), MongoDB connection using Mongoose, and task route integration.

Activity 5: Project Review and Testing

- Reviewed how the frontend and backend work together.
- Summarised the CRUD operations.
- Requested a potential-issues review and a manual testing checklist.

Evidence: Screenshots of all five Code0 activities are available in the "Code0_screenshots" folder in this repository.

Application Screenshots / Demo

The application was tested for the following operations:

- Adding a task.
- Viewing saved tasks.
- Editing a task.
- Marking a task as completed.
- Deleting a task.
- Verifying that tasks remain saved after refreshing the page.

GitHub Repository

"Student Task Manager MERN Repository" (https://github.com/varshinikoluguri/student-task-manager-mern)

