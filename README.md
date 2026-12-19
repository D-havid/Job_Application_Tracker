# Job Application Tracker

A MERN stack web application that helps job seekers manage and track their job applications in one place.

## Features

- Add new job applications.
- View all job applications.
- Edit application details.
- Delete job applications.
- Track application status: Applied, Interview, Selected, Rejected.
- Dashboard with application statistics.
- Store application data in MongoDB.

## Technology Stack

- **Frontend:** React.js, JavaScript, HTML, CSS, React Router DOM
- **Backend:** Node.js, Express.js, Mongoose
- **Database:** MongoDB Atlas
- **Tools:** VS Code, CodeZero, Postman, Git, GitHub

## Project Structure

```text
Frigga_Assingment/
├── backend/
│   ├── models/
│   │   └── Application.js
│   ├── routes/
│   │   └── applicationRoutes.js
│   ├── .gitignore
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   ├── ApplicationsList.jsx
│   │   │   ├── AddApplication.jsx
│   │   │   └── EditApplication.jsx
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
├── .gitignore
└── README.md
```

## Application Architecture

1. React.js provides the user interface.
2. React sends HTTP requests to the Express.js API.
3. Express.js handles API requests.
4. Mongoose communicates with MongoDB.
5. MongoDB stores application details.
6. The backend sends responses to the frontend.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/applications` | Get all applications |
| POST | `/api/applications` | Add an application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/D-havid/Job_Application_Tracker.git
cd Job_Application_Tracker
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

Start the backend:

```bash
npm run dev
```

Backend runs at `http://localhost:5000`.

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at `http://localhost:5173`.

## Testing

The following functionalities were tested:

- Adding a new job application.
- Viewing saved applications.
- Updating application details and status.
- Deleting an application.
- Checking dashboard statistics.
- Testing GET, POST, PUT, and DELETE APIs using Postman.
- Verifying MongoDB data persistence.

## CodeZero AI Development Activities

### Activity 1: Project Planning and Requirement Analysis

- **CodeZero Usage:** Used CodeZero AI to analyze the assignment requirements and create a development plan.
- **My Verification:** Reviewed the proposed architecture, features, and development phases before approving the plan.
- **Final Outcome:** Created a structured development plan for the MERN stack application.

### Activity 2: Environment Configuration Planning

- **CodeZero Usage:** Asked CodeZero to update the development plan to include secure environment variable configuration.
- **My Verification:** Reviewed the suggestions for `.env`, `.env.example`, and `.gitignore` to protect database credentials.
- **Final Outcome:** Added environment configuration and credential protection to the project plan.

### Activity 3: Initial Project Structure Generation

- **CodeZero Usage:** Used CodeZero AI to generate the initial frontend and backend folder structure after approving its development plan.
- **My Verification:** Inspected the generated folders and files in Visual Studio Code and continued the implementation.
- **Final Outcome:** Established the initial project structure for the Job Application Tracker.

## AI Development Experience

AI assistance helped with project planning, understanding the MERN architecture, and resolving development issues.

I independently reviewed the generated code, configured MongoDB Atlas, implemented and tested application workflows, and verified API responses.

This project helped me improve my understanding of React, Node.js, Express.js, MongoDB, REST APIs, and full-stack application development.

## Known Limitations

- User authentication is not implemented.
- Search and filtering are not implemented.
- The application currently runs locally.

## Author

**Dhavid Kallem**