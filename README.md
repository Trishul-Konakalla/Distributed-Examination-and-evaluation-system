# EduAssess Global - Online Examination Platform

A high-concurrency, microservices-based digital evaluation platform for remote academic and professional certifications with automated scoring.

## Project Structure

```
SOA project 012/
├── backend/                    # Spring Boot microservices
│   ├── eureka-server/         # Service discovery
│   ├── api-gateway/           # Request routing & JWT validation
│   ├── auth-service/          # Authentication & authorization
│   ├── exam-service/          # Exam & question management
│   ├── submission-service/    # Answer submissions
│   ├── evaluation-service/    # Auto-evaluation (MCQ & coding)
│   ├── analytics-service/     # Analytics & dashboards
│   ├── start-all-services.bat # Launch all services
│   └── README.md              # Backend documentation
├── frontend/                   # React application
│   ├── src/
│   │   ├── pages/            # Page components
│   │   ├── components/       # Reusable components
│   │   ├── services/         # API client
│   │   ├── App.js            # Routing
│   │   ├── AuthContext.js    # Auth state
│   │   └── index.js          # Entry point
│   ├── public/               # Static assets
│   ├── package.json          # Dependencies
│   └── README.md             # Frontend documentation
└── README.md                 # This file
```

## Quick Start

### Backend Setup

1. **Prerequisites**
   - Java 21+
   - Maven 3.8+
   - MySQL 8.0+

2. **Database Setup**
   ```sql
   CREATE DATABASE auth_db;
   CREATE DATABASE exam_db;
   CREATE DATABASE submission_db;
   CREATE DATABASE evaluation_db;
   ```

3. **Start Services**
   ```bash
   cd backend
   start-all-services.bat
   ```

   All 7 services launch in separate windows. Wait ~30 seconds for initialization.

4. **Verify**
   - Eureka: http://localhost:8761
   - API Gateway: http://localhost:8080

### Frontend Setup

1. **Prerequisites**
   - Node.js 16+
   - npm 8+

2. **Install & Run**
   ```bash
   cd frontend
   npm install
   npm start
   ```

   Frontend opens at http://localhost:3000

## Features

### For Students
✅ Secure login with JWT authentication  
✅ Browse and take timed exams  
✅ Real-time countdown timer with auto-submit  
✅ Submit code for automated evaluation  
✅ View personal dashboard with statistics  
✅ Track exam history and performance  

### For Administrators
✅ Create and manage exams  
✅ Add questions with multiple choice options  
✅ Manage reusable question bank (by subject, topic, difficulty)  
✅ View all student submissions  
✅ Trigger auto-evaluation of submissions  
✅ View platform analytics and exam statistics  

## Architecture

### Microservices
- **Eureka Server** (8761) - Service discovery & registration
- **API Gateway** (8080) - Request routing, JWT validation, load balancing
- **Auth Service** (8081) - User management, JWT + refresh tokens
- **Exam Service** (8082) - Exams, questions, question bank, timed sessions
- **Submission Service** (8083) - Answer submissions
- **Evaluation Service** (8084) - MCQ & coding evaluation
- **Analytics Service** (8085) - Dashboards & statistics

### Key Technologies
- **Backend**: Spring Boot 3.4.3, Spring Cloud, Spring Security, JWT, MySQL
- **Frontend**: React 18, React Router, Axios
- **Communication**: REST APIs, Feign clients, Spring Cloud Gateway
- **Security**: JWT tokens, BCrypt hashing, role-based access control
- **Discovery**: Netflix Eureka
- **Load Balancing**: Ribbon client-side load balancing

## API Endpoints

All endpoints go through API Gateway on port 8080.

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login & get JWT + refresh token
- `POST /api/auth/refresh` - Refresh access token
- `POST /api/auth/logout` - Logout & revoke refresh token
- `GET /api/auth/validate` - Validate JWT token

### Exams
- `GET /api/exams` - List all exams
- `POST /api/exams` - Create exam (ADMIN)
- `GET /api/exams/{id}` - Get exam details
- `PUT /api/exams/{id}` - Update exam (ADMIN)
- `DELETE /api/exams/{id}` - Delete exam (ADMIN)

### Questions
- `GET /api/exams/{examId}/questions` - Get exam questions
- `POST /api/exams/{examId}/questions` - Add question (ADMIN)
- `DELETE /api/exams/questions/{id}` - Delete question (ADMIN)

### Question Bank
- `GET /api/question-bank` - List all questions
- `GET /api/question-bank/subject/{subject}` - Filter by subject
- `GET /api/question-bank/subject/{subject}/difficulty/{difficulty}` - Filter by subject & difficulty
- `POST /api/question-bank` - Add question (ADMIN)
- `DELETE /api/question-bank/{id}` - Delete question (ADMIN)

### Exam Sessions
- `POST /api/sessions/start?examId={id}` - Start timed session
- `GET /api/sessions/{id}` - Get session status
- `POST /api/sessions/{id}/submit` - Submit session
- `GET /api/sessions/student/{username}` - Get student's sessions

### Submissions
- `POST /api/submissions` - Submit answers
- `GET /api/submissions` - Get all submissions (ADMIN)
- `GET /api/submissions/student/{username}` - Get student's submissions
- `GET /api/submissions/exam/{examId}` - Get exam submissions

### Evaluations
- `POST /api/evaluations/auto-evaluate` - Auto-evaluate submission
- `GET /api/evaluations` - Get all evaluations (ADMIN)
- `GET /api/evaluations/student/{username}` - Get student's evaluations
- `GET /api/evaluations/exam/{examId}` - Get exam evaluations

### Coding Evaluation
- `POST /api/coding/evaluate` - Submit & evaluate code
- `GET /api/coding/student/{username}` - Get student's code submissions
- `GET /api/coding/exam/{examId}` - Get exam code submissions

### Analytics
- `GET /api/analytics/dashboard/{username}` - Student dashboard
- `GET /api/analytics/exam/{examId}` - Exam analytics
- `GET /api/analytics/summary` - Platform summary

## Testing

### Manual Testing
1. Open http://localhost:3000
2. Register as STUDENT or ADMIN
3. Login
4. Explore features based on role

### API Testing
Use Postman collection: `SOA_Online_Examination_System.postman_collection.json`

### Example Workflow
```
1. Register: POST /api/auth/register
   { "username": "alice", "password": "pass123", "role": "STUDENT" }

2. Login: POST /api/auth/login
   { "username": "alice", "password": "pass123" }
   → Returns: { "token": "...", "refreshToken": "..." }

3. Create Exam (ADMIN): POST /api/exams
   { "title": "Java Basics", "subject": "Programming", "durationMinutes": 60, "totalMarks": 100 }

4. Add Questions: POST /api/exams/1/questions
   { "questionText": "What is Java?", "optionA": "...", "optionB": "...", "optionC": "...", "optionD": "...", "correctAnswer": "A", "marks": 1 }

5. Start Session (STUDENT): POST /api/sessions/start?examId=1
   → Returns: { "id": 1, "expiresAt": "2024-12-28T10:30:00", "status": "STARTED" }

6. Submit Answers: POST /api/submissions
   { "examId": 1, "studentUsername": "alice", "answersJson": "{\"1\":\"A\",\"2\":\"B\"}" }

7. Auto-Evaluate: POST /api/evaluations/auto-evaluate
   { "submissionId": 1, "correctAnswers": {"1":"A","2":"B"}, "totalMarks": 100, "passingMarks": 50 }

8. View Dashboard: GET /api/analytics/dashboard/alice
   → Returns: { "totalExamsTaken": 1, "totalPassed": 1, "totalFailed": 0, "averageScore": 100, "recentResults": [...] }
```

## Performance & Scalability

- **High Concurrency**: Microservices architecture handles extreme concurrent access
- **Load Balancing**: API Gateway distributes requests across service instances
- **Service Discovery**: Eureka enables dynamic scaling
- **Stateless Auth**: JWT tokens eliminate session storage bottlenecks
- **Database Isolation**: Each service has its own database for independent scaling
- **Async Processing**: Feign clients for inter-service communication

## Security

- **JWT Authentication**: 24-hour access tokens + 7-day refresh tokens
- **Password Hashing**: BCrypt with salt
- **Role-Based Access**: STUDENT vs ADMIN authorization
- **API Gateway Validation**: All requests validated before routing
- **Stateless Design**: No server-side session storage

## Troubleshooting

### Services won't start
- Check Java 21 is installed: `java -version`
- Check MySQL is running
- Check ports 8761-8085 are available

### Frontend can't connect to backend
- Ensure all backend services are running
- Check API Gateway is on port 8080
- Check browser console for CORS errors

### Database errors
- Verify MySQL credentials in `application.properties`
- Ensure databases exist: `SHOW DATABASES;`
- Check MySQL is running: `mysql -u root -p`

## Documentation

- **Backend**: See `backend/README.md`
- **Frontend**: See `frontend/README.md`
- **API Docs**: http://localhost:8080/swagger-ui.html (when services running)

## License

Educational project for SOA demonstration.
"# Distributed-Examination-and-evaluation-system" 
