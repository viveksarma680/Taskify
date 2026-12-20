# Taskify

Taskify is a full-stack task management application built using the MERN stack (MongoDB, Express.js, React, and Node.js). It allows users to create, organize, update, and manage their personal tasks through a responsive dashboard.

## Live Demo

- Frontend: https://taskify-three-tau.vercel.app/
- Backend: https://taskify-backend-h1rd.onrender.com
- GitHub: https://github.com/viveksarma680/Taskify

**Note:** The backend is hosted on Render's free tier, which goes to sleep after 15 minutes of inactivity. The first request may take approximately 60 seconds to respond due to a cold start. Subsequent requests respond normally.

## Features

- User registration, login, and logout.
- Automatic login after successful registration.
- Create, view, edit, and delete tasks.
- Add optional task descriptions and due dates.
- Set task priority: Low, Medium, or High.
- Mark tasks as Pending or Completed.
- Filter tasks by status and priority.
- Preserve selected filters after refreshing the page.
- JWT-based authentication and protected routes.
- User-specific task management.
- Responsive design for desktop and mobile devices.

## Technologies Used

| Category | Technologies |
| --- | --- |
| Frontend | React, Vite, CSS |
| Routing | React Router |
| HTTP Client | Axios |
| Icons | Lucide React |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcrypt |
| Frontend Hosting | Vercel |
| Backend Hosting | Render |
| Version Control | Git, GitHub |

## Application Architecture

```text
React Frontend (Vercel)
          |
          | HTTP / REST API (Axios)
          |
Node.js + Express Backend (Render)
          |
          | Mongoose
          |
MongoDB Atlas
```

## Project Structure

```text
Taskify/
├── backend/
│   ├── middleware/
│   │   └── authMiddleware.js
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   └── taskRoutes.js
│   ├── index.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AuthLayout.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   ├── TaskForm.jsx
│   │   │   ├── TaskFilter.jsx
│   │   │   └── TaskList.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── CreateTask.jsx
│   │   │   └── EditTask.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── vercel.json
│   ├── vite.config.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Node.js 24
- npm
- Git
- MongoDB or MongoDB Atlas

### 1. Clone the Repository

```bash
git clone https://github.com/viveksarma680/Taskify.git
cd Taskify
```

### 2. Install Dependencies

Install the backend and frontend dependencies from the project root.

```bash
npm ci --prefix backend
npm ci --prefix frontend
```

### 3. Configure Environment Variables

Create a `.env` file inside the `backend` directory.

```env
MONGO_URI=your_mongodb_connection_string
PORT=3000
JWT_SECRET=your_jwt_secret
```

Generate a random JWT secret using the following command:

```bash
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

If using a local MongoDB instance, the connection string can be:

```env
MONGO_URI=mongodb://127.0.0.1:27017/taskify
```

Environment files containing sensitive information are excluded from Git using `.gitignore`.

### 4. Start the Backend

Open a terminal from the project root.

```bash
cd backend
node index.js
```

The backend will run at:

http://localhost:3000

Expected response:

```text
Welcome to Taskify Backend
```

### 5. Start the Frontend

Open a separate terminal from the project root.

```bash
cd frontend
npm run dev
```

The frontend will usually run at:

http://localhost:5173

The frontend connects to `http://localhost:3000` by default.

To connect to a different backend, create a `.env` file inside the `frontend` directory and add:

```env
VITE_API_URL=your_backend_url
```

Restart the Vite development server after changing environment variables.

## API Endpoints

### Authentication

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/auth/signup` | Register a new user |
| POST | `/auth/login` | Authenticate an existing user |

### Task Management

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/tasks` | Retrieve the authenticated user's tasks |
| POST | `/tasks` | Create a new task |
| GET | `/tasks/:id` | Retrieve a specific task |
| PUT | `/tasks/:id` | Update an existing task |
| DELETE | `/tasks/:id` | Delete a task |

All task management endpoints require a valid JWT in the Authorization header.

```text
Authorization: Bearer <token>
```

### Filtering Tasks

Tasks can be filtered using query parameters.

Filter by status:

```text
GET /tasks?status=Pending
```

Filter by priority:

```text
GET /tasks?priority=High
```

Combine both filters:

```text
GET /tasks?status=Pending&priority=High
```

The frontend preserves selected filters using URL query parameters, allowing users to refresh or bookmark a filtered view.

## Task Data Model

| Field | Type | Requirement | Default |
| --- | --- | --- | --- |
| Title | String | Required | — |
| Description | String | Optional | — |
| Due Date | Date | Optional | — |
| Priority | String | Low, Medium, High | Low |
| Status | String | Pending, Completed | Pending |

### Example Task Request

Send the following JSON to `POST /tasks`.

```json
{
    "title": "Complete assignment",
    "description": "Finish the Taskify project",
    "dueDate": "2027-01-15",
    "priority": "High"
}
```

New tasks created through the frontend have a default status of `Pending`.

### Mark a Task as Completed

Send the following JSON to `PUT /tasks/:id`.

```json
{
    "status": "Completed"
}
```

## Authentication and Authorization

- User passwords are hashed using bcrypt before being stored in the database.
- JWT is used to authenticate users.
- The authentication token and user profile are stored in sessionStorage.
- Axios request interceptors attach the JWT to API requests.
- Backend authentication middleware verifies the JWT.
- Users can access and manage only their own tasks.
- Protected routes prevent unauthenticated access to the dashboard.
- Unauthorized task requests redirect the user to the login page.
- Logout removes the stored authentication information.

## Build and Lint

Run the following commands inside the `frontend` directory.

### Check Code Quality

```bash
npm run lint
```

### Create Production Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Deployment

Taskify is deployed using the following cloud services.

| Component | Platform |
| --- | --- |
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |
| Source Code | GitHub |

### Frontend Deployment

The React application is deployed on Vercel using the following configuration.

| Setting | Value |
| --- | --- |
| Framework | Vite |
| Root Directory | frontend |
| Build Command | npm run build |
| Output Directory | dist |

The frontend environment variable is configured as:

```env
VITE_API_URL=https://taskify-backend-h1rd.onrender.com
```

The `vercel.json` configuration supports direct navigation and page refreshes for React Router routes.

### Backend Deployment

The Express backend is deployed on Render using the following configuration.

| Setting | Value |
| --- | --- |
| Runtime | Node.js |
| Root Directory | backend |
| Build Command | npm ci |
| Start Command | node index.js |

Database credentials and JWT secrets are managed through backend environment variables.

The free Render instance may take additional time to respond to the first request after a period of inactivity.

## Author

Vivek Sarma

GitHub: https://github.com/viveksarma680