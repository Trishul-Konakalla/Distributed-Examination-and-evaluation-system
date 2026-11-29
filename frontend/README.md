# EduAssess Global - Frontend

React-based frontend for the EduAssess Global online examination platform.

## Setup

```bash
cd frontend
npm install
```

## Run

```bash
npm start
```

Frontend runs on `http://localhost:3000` and proxies API calls to `http://localhost:8080` (API Gateway).

## Features

### Student
- Register & Login with JWT authentication
- View available exams
- Take timed exams with countdown timer
- Submit answers and get instant results
- Submit code for automated evaluation
- View personal dashboard with statistics
- Track exam history and performance

### Admin
- Create and manage exams
- Add questions with multiple choice options
- Manage reusable question bank (by subject, topic, difficulty)
- View all student submissions
- Trigger auto-evaluation of submissions
- View platform analytics and exam statistics

## Architecture

- **AuthContext** - Global authentication state with JWT + refresh token support
- **API Service** - Axios client with JWT interceptor and auto-refresh
- **Protected Routes** - Role-based access control (STUDENT/ADMIN)
- **Responsive UI** - Inline CSS styling for simplicity

## API Integration

All API calls go through the API Gateway on port 8080:
- Auth: `/api/auth/**`
- Exams: `/api/exams/**`
- Sessions: `/api/sessions/**`
- Submissions: `/api/submissions/**`
- Evaluations: `/api/evaluations/**`
- Coding: `/api/coding/**`
- Question Bank: `/api/question-bank/**`
- Analytics: `/api/analytics/**`
