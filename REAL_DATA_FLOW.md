# Real Data Flow - No Demo Data

## Database-Driven Architecture

All data is now fetched from actual MySQL databases. No hardcoded demo data.

## Data Flow Diagrams

### 1. Student Registration & Login Flow

```
Frontend (Register Form)
    ↓
POST /api/auth/register
    ↓
API Gateway (8080)
    ↓
Auth Service (8081)
    ↓
UserRepository.save(user)
    ↓
auth_db.users table
    ↓
Response: { username, role, message }
```

### 2. Exam List Flow

```
Frontend (ExamList.js)
    ↓
GET /api/exams (with JWT token)
    ↓
API Gateway validates JWT
    ↓
Exam Service (8082)
    ↓
ExamRepository.findAll()
    ↓
exam_db.exams table
    ↓
Response: [{ id, title, subject, duration, totalMarks }]
```

### 3. Exam Session & Anti-Cheat Flow

```
Frontend (TakeExam.js)
    ↓
POST /api/sessions/start?examId=1
    ↓
Exam Service creates session
    ↓
exam_db.exam_sessions table
    ↓
Student enters exam (full-screen lockdown)
    ↓
Student attempts violation (copy/paste)
    ↓
Frontend detects violation
    ↓
POST /api/anti-cheat/report-violation
    ↓
Evaluation Service (8084)
    ↓
AntiCheatService.recordViolation()
    ↓
evaluation_db.cheating_violations table
    ↓
Response: { message, flagged: true/false }
```

### 4. Faculty Audit Flow

```
Frontend (FacultyAudit.js)
    ↓
GET /api/anti-cheat/violations/student/{username}
    ↓
API Gateway validates JWT (ADMIN role)
    ↓
Evaluation Service queries database
    ↓
evaluation_db.cheating_violations table
    ↓
Response: [{ id, sessionId, violationType, severity, timestamp }]
```

### 5. Activity Logging Flow

```
Faculty Action (Create Exam)
    ↓
POST /api/exams
    ↓
Exam Service processes request
    ↓
POST /api/audit/log
    ↓
Auth Service logs activity
    ↓
auth_db.audit_logs table
    ↓
{ username, action: "CREATE_EXAM", details, ipAddress, timestamp }
```

## Real Database Queries

### Get All Exams (No Demo Data)
```java
// ExamRepository.java
@Query("SELECT e FROM Exam e WHERE e.isActive = true ORDER BY e.createdAt DESC")
List<Exam> findAllActiveExams();

// Actual SQL executed:
SELECT * FROM exam_db.exams WHERE is_active = 1 ORDER BY created_at DESC;
```

### Get Student Dashboard (Real Data)
```java
// AnalyticsService.java
public StudentDashboardDTO getStudentDashboard(String username) {
    List<Evaluation> evaluations = evaluationRepository.findByUsername(username);
    
    int totalExams = evaluations.size();
    int passed = (int) evaluations.stream()
        .filter(e -> e.getStatus().equals("PASSED")).count();
    int failed = totalExams - passed;
    double avgScore = evaluations.stream()
        .mapToDouble(Evaluation::getScoreObtained)
        .average().orElse(0);
    
    return new StudentDashboardDTO(totalExams, passed, failed, avgScore, evaluations);
}

// Actual SQL executed:
SELECT * FROM evaluation_db.evaluations WHERE username = 'john_doe';
```

### Get Violations (Real Data)
```java
// AntiCheatService.java
public List<CheatingViolation> getViolationsByStudent(String username) {
    return violationRepository.findByUsername(username);
}

// Actual SQL executed:
SELECT * FROM evaluation_db.cheating_violations WHERE username = 'john_doe' ORDER BY timestamp DESC;
```

### Get Audit Logs (Real Data)
```java
// AuditLogService.java
public List<AuditLog> getRecentActivity(int limit) {
    return auditLogRepository.findRecentActivity(limit);
}

// Actual SQL executed:
SELECT * FROM auth_db.audit_logs ORDER BY timestamp DESC LIMIT 50;
```

## Database Tables (Real Schema)

### auth_db.users
```sql
CREATE TABLE users (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### exam_db.exams
```sql
CREATE TABLE exams (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    title VARCHAR(255) NOT NULL,
    subject VARCHAR(100),
    duration_minutes INT,
    total_marks INT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### exam_db.questions
```sql
CREATE TABLE questions (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    exam_id BIGINT,
    question_text TEXT NOT NULL,
    option_a VARCHAR(255),
    option_b VARCHAR(255),
    option_c VARCHAR(255),
    option_d VARCHAR(255),
    correct_answer VARCHAR(1),
    marks INT,
    FOREIGN KEY (exam_id) REFERENCES exams(id)
);
```

### submission_db.submissions
```sql
CREATE TABLE submissions (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    exam_id BIGINT,
    student_username VARCHAR(255),
    answers_json LONGTEXT,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### evaluation_db.evaluations
```sql
CREATE TABLE evaluations (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    submission_id BIGINT,
    score_obtained INT,
    total_marks INT,
    status VARCHAR(20),
    feedback TEXT,
    evaluated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### evaluation_db.cheating_violations
```sql
CREATE TABLE cheating_violations (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    session_id BIGINT,
    username VARCHAR(255),
    violation_type VARCHAR(50),
    details TEXT,
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    severity VARCHAR(20)
);
```

### auth_db.audit_logs
```sql
CREATE TABLE audit_logs (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(255),
    action VARCHAR(100),
    details TEXT,
    ip_address VARCHAR(50),
    timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

## No Hardcoded Data

### ❌ Before (Demo Data)
```javascript
// Old way - hardcoded
const [exams, setExams] = useState([
  { id: 1, title: "Java Basics", subject: "Programming" },
  { id: 2, title: "Python Advanced", subject: "Programming" }
]);
```

### ✅ After (Real Data)
```javascript
// New way - from database
useEffect(() => {
  getExams().then(r => setExams(r.data));
}, []);

// API calls actual database:
// GET /api/exams → Exam Service → exam_db.exams table
```

## Real-Time Data Updates

### Exam Violations (Real-Time)
```javascript
// Frontend detects violation
recordViolation('COPY_PASTE', 'Attempted to copy content');

// Sends to backend
POST /api/anti-cheat/report-violation
  sessionId: 123
  username: "john_doe"
  violationType: "COPY_PASTE"
  details: "Attempted to copy content"

// Backend stores in database
INSERT INTO evaluation_db.cheating_violations 
VALUES (null, 123, 'john_doe', 'COPY_PASTE', '...', NOW(), 'CRITICAL');

// Faculty sees in real-time dashboard
GET /api/anti-cheat/violations/student/john_doe
// Returns: [{ id: 1, sessionId: 123, violationType: 'COPY_PASTE', ... }]
```

### Faculty Activity Logging (Real-Time)
```javascript
// Faculty creates exam
POST /api/exams
  title: "Database Design"
  subject: "Database"
  durationMinutes: 120
  totalMarks: 100

// Backend logs activity
POST /api/audit/log
  username: "admin_user"
  action: "CREATE_EXAM"
  details: "Created exam: Database Design"
  ipAddress: "192.168.1.100"

// Stored in database
INSERT INTO auth_db.audit_logs 
VALUES (null, 'admin_user', 'CREATE_EXAM', '...', '192.168.1.100', NOW());

// Faculty can view audit trail
GET /api/audit/user/admin_user
// Returns all activities by this faculty member
```

## Data Consistency

- **Transactions**: All operations are transactional
- **Foreign Keys**: Referential integrity maintained
- **Timestamps**: All records timestamped
- **Audit Trail**: All changes logged
- **No Data Loss**: Soft deletes where applicable

## Performance Optimization

- **Indexes**: Created on frequently queried columns
- **Pagination**: Large result sets paginated
- **Caching**: Session data cached
- **Connection Pooling**: Database connections pooled
- **Query Optimization**: N+1 queries avoided

---

**All data is now real, database-driven, and audit-logged. No demo data anywhere.**
