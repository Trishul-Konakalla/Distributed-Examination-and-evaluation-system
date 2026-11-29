# EduAssess Global - Backend

Spring Boot microservices architecture for the EduAssess Global online examination platform.

## Microservices

| Service | Port | Purpose |
|---------|------|---------|
| Eureka Server | 8761 | Service discovery & registration |
| API Gateway | 8080 | Request routing, JWT validation, load balancing |
| Auth Service | 8081 | User registration, login, JWT + refresh tokens |
| Exam Service | 8082 | Exam CRUD, question management, question bank, timed sessions |
| Submission Service | 8083 | Student answer submissions |
| Evaluation Service | 8084 | MCQ auto-evaluation, coding evaluation with test cases |
| Analytics Service | 8085 | Student dashboard, exam analytics, platform summary |

## Quick Start

### Prerequisites
- Java 21+
- Maven 3.8+
- MySQL 8.0+
- Windows (for batch scripts)

### Database Setup

Create databases:
```sql
CREATE DATABASE auth_db;
CREATE DATABASE exam_db;
CREATE DATABASE submission_db;
CREATE DATABASE evaluation_db;
```

Update credentials in each service's `application.properties`:
```properties
spring.datasource.username=root
spring.datasource.password=Trishul@1820
```

### Start All Services

```bash
cd "c:\SOA project 012"
start-all-services.bat
```

This launches all 7 services in separate terminal windows.

### Access Points

- **Eureka Dashboard**: http://localhost:8761
- **API Gateway**: http://localhost:8080
- **Swagger UI** (via Gateway): http://localhost:8080/swagger-ui.html
- **Individual Service Swagger**:
  - Auth: http://localhost:8081/swagger-ui.html
  - Exam: http://localhost:8082/swagger-ui.html
  - Submission: http://localhost:8083/swagger-ui.html
  - Evaluation: http://localhost:8084/swagger-ui.html
  - Analytics: http://localhost:8085/swagger-ui.html

## Key Features

### Auth Service
- User registration with role (STUDENT/ADMIN)
- JWT token generation (24-hour expiry)
- Refresh token support (7-day expiry)
- Logout with token revocation
- BCrypt password hashing

### Exam Service
- Full exam CRUD
- Question management (MCQ)
- Reusable question bank (by subject, topic, difficulty)
- Real-time timed exam sessions with auto-expire
- Session status tracking (STARTED, SUBMITTED, EXPIRED)

### Submission Service
- Store student answer submissions
- Query submissions by student/exam
- JSON-based answer storage

### Evaluation Service
- Auto-evaluate MCQ submissions against answer keys
- Automated coding evaluation with test cases
- Support for JAVA, PYTHON, JAVASCRIPT
- Pass/fail determination based on passing marks threshold

### Analytics Service
- Student dashboard (total exams, pass/fail, average score, recent results)
- Exam analytics (pass rate, average score, highest/lowest)
- Platform summary (total exams, submissions, unique students)
- Inter-service communication via Feign clients

### API Gateway
- JWT validation on all protected routes
- Dynamic service routing via Eureka
- Load balancing with `lb://` prefix
- Public routes: `/api/auth/**`, `/swagger-ui/**`, `/v3/api-docs/**`

## Architecture Patterns

- **Microservices**: Independent services with separate databases
- **Service Discovery**: Eureka for dynamic service registration
- **API Gateway**: Spring Cloud Gateway for routing and JWT validation
- **Inter-Service Communication**: Feign clients for synchronous calls
- **Load Balancing**: Ribbon-based client-side load balancing
- **JWT Security**: Stateless authentication with refresh tokens
- **Database per Service**: Each service has its own MySQL database

## Configuration

All services auto-register with Eureka on startup. Gateway routes are configured in `api-gateway/src/main/resources/application.properties`.

JWT secret (must match across all services):
```
jwt.secret=9a2f8c4e1b7d3a6f8e2c4b0a8f6d2e1c9b7a5f3e1d8c6b4a2f0e9d7c5b3a1f0e
```

## Testing

Use Postman collection: `SOA_Online_Examination_System.postman_collection.json`

### Example Flow
1. Register: `POST /api/auth/register` → get user
2. Login: `POST /api/auth/login` → get JWT + refresh token
3. Create Exam (ADMIN): `POST /api/exams`
4. Add Questions: `POST /api/exams/{id}/questions`
5. Start Session (STUDENT): `POST /api/sessions/start?examId={id}`
6. Submit Answers: `POST /api/submissions`
7. Auto-Evaluate: `POST /api/evaluations/auto-evaluate`
8. View Dashboard: `GET /api/analytics/dashboard/{username}`
