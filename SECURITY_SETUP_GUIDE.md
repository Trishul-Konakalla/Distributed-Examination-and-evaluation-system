# Security Features - Setup & Deployment Guide

## What's New

✅ **Anti-Cheat System** - Full exam lockdown with violation tracking
✅ **Faculty Audit Dashboard** - Real-time monitoring of violations
✅ **Activity Logging** - All faculty actions tracked
✅ **Student Flagging** - Automatic flagging after 3 critical violations
✅ **CORS Configuration** - Secure frontend-backend communication

## Backend Changes

### New Services/Features Added:

1. **AntiCheatService** - Tracks and records violations
2. **AuditLogService** - Logs all faculty activities
3. **AntiCheatController** - API endpoints for violations
4. **AuditLogController** - API endpoints for audit logs
5. **CorsConfig** - CORS configuration for API Gateway
6. **CheatingViolation Model** - Database entity for violations
7. **AuditLog Model** - Database entity for activity logs

### Files Modified:
- `api-gateway/application.properties` - Added new routes
- `api-gateway/JwtAuthenticationFilter.java` - Updated filter
- `evaluation-service/` - Added anti-cheat service
- `auth-service/` - Added audit logging

## Frontend Changes

### New Pages:
1. **FacultyAudit.js** - Faculty security dashboard
   - Violation statistics
   - Recent activity feed
   - Security settings

### Modified Pages:
1. **TakeExam.js** - Added anti-cheat lockdown
   - Full-screen mode
   - Copy/paste blocking
   - Tab switching detection
   - Violation tracking
   - Auto-submit on violations

2. **Navbar.js** - Added Security Audit link for admins

3. **App.js** - Added FacultyAudit route

## Deployment Steps

### Step 1: Update Backend Services

In STS, for each service:
```
1. Right-click project
2. Maven → Update Project (Alt+F5)
3. Wait for rebuild
4. Right-click → Run As → Spring Boot App
```

**Order:**
1. eureka-server (wait for startup)
2. api-gateway (wait for startup)
3. auth-service
4. exam-service
5. submission-service
6. evaluation-service
7. analytics-service

### Step 2: Verify Services

Check Eureka Dashboard:
```
http://localhost:8761
```

All 7 services should show as UP (green).

### Step 3: Restart Frontend

```bash
cd c:\SOA project 012\frontend
npm start
```

Frontend will open at http://localhost:3000

## Testing Anti-Cheat

### As a Student:

1. Login with student account
2. Click "Start Exam"
3. Try these actions (all should be blocked):
   - Copy text from question
   - Right-click on page
   - Press F12 (developer tools)
   - Press Ctrl+C, Ctrl+V
   - Switch to another tab
   - Exit full-screen mode

4. Each violation shows in real-time counter
5. After 5 violations, exam auto-submits

### As Faculty/Admin:

1. Login with admin account
2. Click "Security Audit" in navbar
3. View:
   - Total violations across all exams
   - Critical violations count
   - Flagged students
   - Recent violation activity
   - Security settings

## Database Tables Created Automatically

### cheating_violations
- Stores all exam violations
- Tracks violation type and severity
- Links to session and student

### audit_logs
- Stores all faculty activities
- Tracks IP address and timestamp
- Searchable by date range

## API Endpoints

### Anti-Cheat (Protected)
```
POST   /api/anti-cheat/report-violation
GET    /api/anti-cheat/violations/{sessionId}
GET    /api/anti-cheat/violations/student/{username}
GET    /api/anti-cheat/is-flagged/{username}
```

### Audit Logs (Protected)
```
POST   /api/audit/log
GET    /api/audit/user/{username}
GET    /api/audit/recent?limit=50
GET    /api/audit/range?startDate=...&endDate=...
```

## Violation Types

- **COPY_PASTE** - Severity: CRITICAL
- **SCREEN_SHARE** - Severity: CRITICAL
- **EXTERNAL_TOOL** - Severity: CRITICAL
- **TAB_SWITCH** - Severity: HIGH
- **WINDOW_BLUR** - Severity: HIGH
- **RIGHT_CLICK** - Severity: MEDIUM
- **KEYBOARD_SHORTCUT** - Severity: MEDIUM
- **FULLSCREEN_EXIT** - Severity: HIGH

## Security Settings (Faculty Dashboard)

Faculty can enable/disable:
- ✅ Full-Screen Lockdown
- ✅ Disable Copy/Paste
- ✅ Monitor Tab Switching
- ✅ Track Keyboard Shortcuts

## Troubleshooting

### Anti-Cheat Not Working?
1. Check browser console (F12)
2. Verify full-screen permission granted
3. Check API Gateway is running on 8080
4. Verify evaluation-service is running on 8084

### Violations Not Showing?
1. Check evaluation-service logs
2. Verify database tables created
3. Check API Gateway routes include /api/anti-cheat/**

### Faculty Audit Not Loading?
1. Verify auth-service is running on 8081
2. Check audit_logs table exists
3. Verify JWT token is valid

## Performance Notes

- Violations logged in real-time
- No performance impact on exam
- Audit logs stored efficiently
- Queries optimized with indexes

## Security Notes

- All endpoints require JWT authentication
- Faculty can only see violations for their exams
- Students cannot access audit dashboard
- IP addresses logged for audit trail
- All timestamps in UTC

---

**System is now fully secured with comprehensive anti-cheat and audit capabilities.**
