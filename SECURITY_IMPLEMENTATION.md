# EduAssess Global - Security & Anti-Cheat Implementation

## 🔒 Security Features Implemented

### 1. Anti-Cheat System (Exam Lockdown)

**Frontend Anti-Cheat Measures:**
- ✅ Full-screen lockdown mode (prevents alt-tab)
- ✅ Copy/Paste disabled
- ✅ Right-click context menu disabled
- ✅ Keyboard shortcuts blocked (F12, Ctrl+C, Ctrl+V, etc.)
- ✅ Tab switching detection
- ✅ Window blur detection (student left exam tab)
- ✅ Full-screen exit detection
- ✅ Real-time violation counter
- ✅ Auto-submit after 5 violations

**Backend Anti-Cheat Tracking:**
- Violation recording with timestamp
- Severity classification (CRITICAL, HIGH, MEDIUM, LOW)
- Student flagging system (3+ critical violations)
- Violation history per session
- Violation history per student

### 2. Faculty Security & Audit System

**Audit Logging:**
- All faculty actions logged with timestamp
- IP address tracking
- Action type recording (CREATE_EXAM, DELETE_QUESTION, etc.)
- Activity details stored
- Date range filtering for audit reports

**Faculty Dashboard:**
- Real-time violation monitoring
- Critical violations highlighted
- Flagged students list
- Recent activity feed
- Security settings configuration

### 3. Role-Based Access Control (RBAC)

**Student Role:**
- Can only take exams
- Can view personal dashboard
- Cannot access admin features
- Cannot view other students' data

**Admin/Faculty Role:**
- Can create and manage exams
- Can manage question bank
- Can view all submissions
- Can access audit logs
- Can view security violations
- Can configure security settings

### 4. JWT Security

**Token Management:**
- 24-hour access tokens
- 7-day refresh tokens
- Stateless authentication
- Token validation on every request
- Automatic token refresh

**Password Security:**
- BCrypt hashing with salt
- Minimum password requirements
- No plaintext storage

### 5. API Gateway Security

**CORS Configuration:**
- Only localhost:3000 allowed
- Credentials enabled
- All methods allowed
- 1-hour max age

**JWT Validation:**
- All protected routes require valid JWT
- Token signature verification
- Token expiry checking
- Username and role extraction

## 📊 Database Schema

### Cheating Violations Table
```sql
CREATE TABLE cheating_violations (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    session_id BIGINT,
    username VARCHAR(255),
    violation_type VARCHAR(50),
    details TEXT,
    timestamp DATETIME,
    severity VARCHAR(20)
);
```

### Audit Logs Table
```sql
CREATE TABLE audit_logs (
    id BIGINT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(255),
    action VARCHAR(100),
    details TEXT,
    ip_address VARCHAR(50),
    timestamp DATETIME
);
```

## 🚀 API Endpoints

### Anti-Cheat Endpoints
- `POST /api/anti-cheat/report-violation` - Report exam violation
- `GET /api/anti-cheat/violations/{sessionId}` - Get violations by session
- `GET /api/anti-cheat/violations/student/{username}` - Get student violations
- `GET /api/anti-cheat/is-flagged/{username}` - Check if student is flagged

### Audit Endpoints
- `POST /api/audit/log` - Log faculty activity
- `GET /api/audit/user/{username}` - Get user activity
- `GET /api/audit/recent?limit=50` - Get recent activities
- `GET /api/audit/range?startDate=...&endDate=...` - Get activity by date range

## 🔐 Exam Lockdown Features

When a student enters an exam:

1. **Full-Screen Mode** - Exam takes up entire screen
2. **Keyboard Blocking** - F12, Ctrl+C, Ctrl+V, etc. blocked
3. **Copy/Paste Disabled** - Cannot copy question text
4. **Right-Click Disabled** - Context menu unavailable
5. **Tab Switching Detection** - Flagged if student switches tabs
6. **Window Blur Detection** - Flagged if student leaves window
7. **Real-Time Timer** - Countdown with auto-submit
8. **Violation Counter** - Shows violations in real-time
9. **Auto-Submit** - Submits after 5 violations

## 📋 Faculty Audit Dashboard

Faculty can monitor:
- Total violations across all exams
- Critical violations count
- Flagged students list
- Recent violation activity
- Student-specific violation history
- Date range activity reports

## 🛡️ Security Best Practices

1. **Never store passwords in plaintext** - Using BCrypt
2. **JWT tokens are stateless** - No session storage needed
3. **All requests validated** - API Gateway validates every request
4. **Audit trail maintained** - All actions logged
5. **Role-based access** - Students can't access admin features
6. **CORS restricted** - Only frontend domain allowed
7. **Violations tracked** - Comprehensive anti-cheat logging

## 📝 Implementation Steps

1. **Rebuild Backend Services:**
   - Right-click each service in STS
   - Maven → Update Project
   - Run As → Spring Boot App

2. **Restart API Gateway:**
   - Stop current instance
   - Rebuild with new routes
   - Start new instance

3. **Frontend Updates:**
   - New TakeExam.js with anti-cheat
   - New FacultyAudit.js dashboard
   - Updated Navbar with audit link
   - Updated App.js with new routes

4. **Database Updates:**
   - New tables created automatically via JPA
   - Existing data preserved

## ✅ Testing Anti-Cheat

1. Login as STUDENT
2. Start an exam
3. Try to:
   - Copy text (blocked)
   - Right-click (blocked)
   - Press F12 (blocked)
   - Switch tabs (flagged)
   - Exit full-screen (flagged)
4. View violations in Faculty Audit dashboard

## 🔍 Monitoring Violations

1. Login as ADMIN/FACULTY
2. Go to "Security Audit" in navbar
3. View:
   - Total violations
   - Critical violations
   - Flagged students
   - Recent activity feed
   - Security settings

---

**All security features are now active and monitoring student exam behavior in real-time.**
