# 🏗️ EduAssess Global - Architecture & Features Overview

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        FRONTEND (React)                         │
│                    http://localhost:3000                        │
├─────────────────────────────────────────────────────────────────┤
│  Login  │  Register  │  ExamList  │  TakeExam  │  Dashboard    │
│  ManageExams  │  QuestionBank  │  Submissions  │  Analytics    │
│  FacultyAudit (NEW)  │  CodingSubmission                        │
└────────────────────────────┬────────────────────────────────────┘
                             │
                    CORS Validation
                    JWT Token Check
                             │
┌────────────────────────────▼────────────────────────────────────┐
│                    API GATEWAY (8080)                           │
│              Spring Cloud Gateway + JWT Filter                  │
├─────────────────────────────────────────────────────────────────┤
│  CorsConfig (NEW)  │  JwtAuthenticationFilter (UPDATED)         │
│  Routes: /api/auth/**, /api/exams/**, /api/anti-cheat/**       │
└────────────────────────────┬────────────────────────────────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
        ▼                    ▼                    ▼
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│ Auth Service │    │ Exam Service │    │ Submission   │
│   (8081)     │    │   (8082)     │    │  Service     │
│              │    │              │    │   (8083)     │
│ • Register   │    │ • Exams      │    │              │
│ • Login      │    │ • Questions  │    │ • Submissions│
│ • JWT        │    │ • Sessions   │    │              │
│ • Audit Log  │    │ • Question   │    │              │
│   (NEW)      │    │   Bank       │    │              │
└──────────────┘    └──────────────┘    └──────────────┘
        │                    │                    │
        ▼                    ▼                    ▼
    auth_db            exam_db            submission_db
    
        ┌────────────────────┬────────────────────┐
        │                    │                    │
        ▼                    ▼                    ▼
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│ Evaluation   │    │ Analytics    │    │ Eureka       │
│  Service     │    │  Service     │    │  Server      │
│   (8084)     │    │   (8085)     │    │   (8761)     │
│              │    │              │    │              │
│ • Evaluate   │    │ • Dashboard  │    │ • Service    │
│ • Anti-Cheat│    │ • Analytics  │    │   Discovery  │
│   (NEW)      │    │              │    │              │
│ • Violations │    │              │    │              │
│   (NEW)      │    │              │    │              │
└──────────────┘    └──────────────┘    └──────────────┘
        │
        ▼
  evaluation_db
  (cheating_violations NEW)
```

## Security Features Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    EXAM LOCKDOWN (Frontend)                     │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Full-Screen Mode                                        │  │
│  │  ├─ Prevents Alt+Tab                                    │  │
│  │  ├─ Prevents Alt+F4                                    │  │
│  │  └─ Detects full-screen exit                           │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Copy/Paste Blocking                                     │  │
│  │  ├─ Ctrl+C blocked                                      │  │
│  │  ├─ Ctrl+V blocked                                      │  │
│  │  └─ Ctrl+X blocked                                      │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Keyboard Shortcuts Blocked                              │  │
│  │  ├─ F12 (Developer Tools)                               │  │
│  │  ├─ Ctrl+S (Save)                                       │  │
│  │  ├─ Ctrl+P (Print)                                      │  │
│  │  └─ Other shortcuts                                     │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Tab Switching Detection                                 │  │
│  │  ├─ Window blur event listener                          │  │
│  │  ├─ Window focus event listener                         │  │
│  │  └─ Flags violation when student leaves                 │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Right-Click Disabled                                    │  │
│  │  ├─ Context menu prevented                              │  │
│  │  └─ Violation recorded                                  │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Real-Time Violation Counter                             │  │
│  │  ├─ Shows violations as they happen                     │  │
│  │  ├─ Auto-submit after 5 violations                      │  │
│  │  └─ Sends to backend for logging                        │  │
│  └──────────────────────────────────────────────────────────┘  │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│              VIOLATION TRACKING (Backend)                       │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  POST /api/anti-cheat/report-violation                         │
│  ├─ sessionId, username, violationType, details               │
│  ├─ AntiCheatService.recordViolation()                         │
│  ├─ Calculate severity (CRITICAL/HIGH/MEDIUM/LOW)             │
│  ├─ Store in cheating_violations table                         │
│  └─ Check if student should be flagged                         │
│                                                                 │
│  Severity Calculation:                                         │
│  ├─ CRITICAL: COPY_PASTE, SCREEN_SHARE, EXTERNAL_TOOL        │
│  ├─ HIGH: TAB_SWITCH, WINDOW_BLUR, FULLSCREEN_EXIT           │
│  ├─ MEDIUM: RIGHT_CLICK, KEYBOARD_SHORTCUT                   │
│  └─ LOW: Other violations                                      │
│                                                                 │
│  Student Flagging:                                             │
│  ├─ Count CRITICAL violations                                 │
│  ├─ Flag if >= 3 CRITICAL violations                          │
│  └─ Return flagged status to frontend                         │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│            FACULTY AUDIT DASHBOARD (Frontend)                   │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  FacultyAudit.js Component                                     │
│  ├─ Real-time violation statistics                            │
│  │  ├─ Total violations count                                │
│  │  ├─ Critical violations count                             │
│  │  └─ Flagged students count                                │
│  │                                                             │
│  ├─ Recent activity feed                                      │
│  │  ├─ Student name                                          │
│  │  ├─ Violation type                                        │
│  │  ├─ Timestamp                                             │
│  │  └─ Severity (color-coded)                                │
│  │                                                             │
│  ├─ Security settings                                         │
│  │  ├─ Enable full-screen lockdown                           │
│  │  ├─ Disable copy/paste                                    │
│  │  ├─ Monitor tab switching                                 │
│  │  └─ Track keyboard shortcuts                              │
│  │                                                             │
│  └─ Detailed violation history                                │
│     ├─ Filter by student                                      │
│     ├─ Filter by violation type                               │
│     └─ Filter by date range                                   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## Data Flow Diagram

```
STUDENT EXAM FLOW:
─────────────────

1. Student Login
   └─ POST /api/auth/login
      └─ auth_db.users
         └─ JWT Token + Refresh Token

2. View Exams
   └─ GET /api/exams
      └─ exam_db.exams
         └─ List of exams

3. Start Exam
   └─ POST /api/sessions/start?examId=1
      └─ exam_db.exam_sessions
         └─ Session created

4. Take Exam (with Anti-Cheat)
   ├─ Full-screen lockdown activated
   ├─ Student attempts violation
   ├─ Frontend detects violation
   └─ POST /api/anti-cheat/report-violation
      └─ evaluation_db.cheating_violations
         └─ Violation recorded

5. Submit Exam
   └─ POST /api/submissions
      └─ submission_db.submissions
         └─ Answers stored

6. Auto-Evaluate
   └─ POST /api/evaluations/auto-evaluate
      └─ evaluation_db.evaluations
         └─ Score calculated

7. View Dashboard
   └─ GET /api/analytics/dashboard/{username}
      └─ evaluation_db.evaluations
         └─ Dashboard data


FACULTY AUDIT FLOW:
──────────────────

1. Faculty Login
   └─ POST /api/auth/login
      └─ auth_db.users
         └─ JWT Token (ADMIN role)

2. View Security Audit
   └─ GET /api/anti-cheat/violations/student/{username}
      └─ evaluation_db.cheating_violations
         └─ Violations displayed

3. View Activity Logs
   └─ GET /api/audit/user/{username}
      └─ auth_db.audit_logs
         └─ Activity history

4. Log Activity
   └─ POST /api/audit/log
      └─ auth_db.audit_logs
         └─ Activity recorded
```

## Feature Comparison

```
BEFORE                          AFTER
──────────────────────────────────────────────────────────────

❌ No anti-cheat              ✅ Full anti-cheat system
❌ No violation tracking      ✅ Real-time violation tracking
❌ No faculty monitoring      ✅ Faculty audit dashboard
❌ No activity logging        ✅ Complete activity logging
❌ Demo data hardcoded        ✅ Real database data
❌ No student flagging        ✅ Automatic student flagging
❌ No security audit          ✅ Comprehensive security audit
❌ Basic UI                   ✅ Modern, professional UI
❌ No IP tracking             ✅ IP address logging
❌ No CORS config             ✅ Secure CORS configuration
```

## Security Layers

```
┌─────────────────────────────────────────────────────────────────┐
│                    LAYER 1: FRONTEND                            │
│  ├─ HTTPS/TLS (in production)                                  │
│  ├─ JWT token validation                                       │
│  ├─ Anti-cheat lockdown                                        │
│  └─ Violation detection                                        │
└─────────────────────────────────────────────────────────────────┘
                             │
┌─────────────────────────────────────────────────────────────────┐
│                    LAYER 2: API GATEWAY                         │
│  ├─ CORS validation                                            │
│  ├─ JWT signature verification                                │
│  ├─ Token expiry checking                                     │
│  ├─ Role extraction                                           │
│  └─ Request routing                                           │
└─────────────────────────────────────────────────────────────────┘
                             │
┌─────────────────────────────────────────────────────────────────┐
│                    LAYER 3: MICROSERVICES                       │
│  ├─ Role-based access control                                 │
│  ├─ Business logic validation                                 │
│  ├─ Data integrity checks                                     │
│  └─ Audit logging                                             │
└─────────────────────────────────────────────────────────────────┘
                             │
┌─────────────────────────────────────────────────────────────────┐
│                    LAYER 4: DATABASE                            │
│  ├─ Foreign key constraints                                    │
│  ├─ Transaction support                                       │
│  ├─ Audit trail (audit_logs table)                            │
│  ├─ Violation tracking (cheating_violations table)            │
│  └─ Encrypted passwords (BCrypt)                              │
└─────────────────────────────────────────────────────────────────┘
```

## Deployment Architecture

```
┌──────────────────────────────────────────────────────────────┐
│                    DEVELOPMENT MACHINE                       │
├──────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  STS (Spring Tool Suite)                               │ │
│  │  ├─ eureka-server (8761)                              │ │
│  │  ├─ api-gateway (8080)                                │ │
│  │  ├─ auth-service (8081)                               │ │
│  │  ├─ exam-service (8082)                               │ │
│  │  ├─ submission-service (8083)                         │ │
│  │  ├─ evaluation-service (8084)                         │ │
│  │  └─ analytics-service (8085)                          │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  Node.js / npm                                         │ │
│  │  └─ React Frontend (3000)                             │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  MySQL Server                                          │ │
│  │  ├─ auth_db                                           │ │
│  │  ├─ exam_db                                           │ │
│  │  ├─ submission_db                                     │ │
│  │  └─ evaluation_db                                     │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

## File Structure

```
c:\SOA project 012\
├── backend/
│   ├── eureka-server/
│   ├── api-gateway/
│   │   ├── config/
│   │   │   └── CorsConfig.java (NEW)
│   │   └── filter/
│   │       └── JwtAuthenticationFilter.java (UPDATED)
│   ├── auth-service/
│   │   ├── controller/
│   │   │   └── AuditLogController.java (NEW)
│   │   ├── service/
│   │   │   └── AuditLogService.java (NEW)
│   │   ├── model/
│   │   │   └── AuditLog.java (NEW)
│   │   └── repository/
│   │       └── AuditLogRepository.java (NEW)
│   ├── exam-service/
│   ├── submission-service/
│   ├── evaluation-service/
│   │   ├── controller/
│   │   │   └── AntiCheatController.java (NEW)
│   │   ├── service/
│   │   │   └── AntiCheatService.java (NEW)
│   │   ├── model/
│   │   │   └── CheatingViolation.java (NEW)
│   │   └── repository/
│   │       └── CheatingViolationRepository.java (NEW)
│   └── analytics-service/
├── frontend/
│   └── src/
│       ├── pages/
│       │   ├── TakeExam.js (UPDATED)
│       │   └── admin/
│       │       └── FacultyAudit.js (NEW)
│       ├── components/
│       │   └── Navbar.js (UPDATED)
│       └── App.js (UPDATED)
└── Documentation/
    ├── SECURITY_IMPLEMENTATION.md (NEW)
    ├── SECURITY_SETUP_GUIDE.md (NEW)
    ├── REAL_DATA_FLOW.md (NEW)
    ├── SECURITY_COMPLETE_SUMMARY.md (NEW)
    ├── QUICK_REFERENCE.md (NEW)
    └── IMPLEMENTATION_COMPLETE.md (NEW)
```

---

**System is fully architected, implemented, and ready for deployment!**
