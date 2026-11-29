# Quick Reference - Security Features Deployment

## 🚀 Quick Start Commands

### Backend Deployment (STS)

**For each service (in order):**
```
1. Right-click project
2. Maven → Update Project (Alt+F5)
3. Wait for rebuild
4. Right-click → Run As → Spring Boot App
```

**Order of startup:**
1. eureka-server (port 8761)
2. api-gateway (port 8080)
3. auth-service (port 8081)
4. exam-service (port 8082)
5. submission-service (port 8083)
6. evaluation-service (port 8084)
7. analytics-service (port 8085)

### Frontend Deployment

```bash
cd c:\SOA project 012\frontend
npm start
```

Opens at: http://localhost:3000

## ✅ Verification Checklist

### Services Running?
```
http://localhost:8761  → Eureka (should show 7 services UP)
http://localhost:8080  → API Gateway (should be accessible)
http://localhost:3000  → Frontend (should load)
```

### Anti-Cheat Working?
1. Login as STUDENT
2. Start an exam
3. Try to copy text → Should be blocked
4. Try to right-click → Should be blocked
5. Try to press F12 → Should be blocked
6. Switch to another tab → Should be flagged

### Faculty Audit Working?
1. Login as ADMIN
2. Click "Security Audit" in navbar
3. Should see violation statistics
4. Should see recent activity

## 🧪 Testing Scenarios

### Test 1: Copy/Paste Blocking
```
1. Start exam
2. Try Ctrl+C on question text
3. Expected: Blocked, violation recorded
4. Check faculty dashboard: Should show "COPY_PASTE" violation
```

### Test 2: Tab Switching Detection
```
1. Start exam
2. Switch to another tab (Alt+Tab)
3. Expected: Flagged, violation recorded
4. Check faculty dashboard: Should show "TAB_SWITCH" violation
```

### Test 3: Right-Click Blocking
```
1. Start exam
2. Right-click on page
3. Expected: Context menu doesn't appear
4. Check faculty dashboard: Should show "RIGHT_CLICK" violation
```

### Test 4: Keyboard Shortcuts
```
1. Start exam
2. Press F12 (developer tools)
3. Expected: Blocked, violation recorded
4. Check faculty dashboard: Should show "KEYBOARD_SHORTCUT" violation
```

### Test 5: Auto-Submit on Violations
```
1. Start exam
2. Trigger 5 violations (copy, tab switch, etc.)
3. Expected: Exam auto-submits after 5th violation
4. Check faculty dashboard: Should show all 5 violations
```

## 📊 Database Verification

### Check if Tables Created

```sql
-- Connect to MySQL
mysql -u root -p

-- Check auth_db
USE auth_db;
SHOW TABLES;
-- Should include: users, refresh_tokens, audit_logs

-- Check evaluation_db
USE evaluation_db;
SHOW TABLES;
-- Should include: evaluations, coding_submissions, cheating_violations

-- Check if audit_logs table exists
DESC audit_logs;
-- Should show: id, username, action, details, ip_address, timestamp

-- Check if cheating_violations table exists
DESC cheating_violations;
-- Should show: id, session_id, username, violation_type, details, timestamp, severity
```

## 🔍 Troubleshooting

### Issue: Anti-Cheat Not Working

**Check 1: Is evaluation-service running?**
```
STS Console should show: "Started EvaluationServiceApplication"
```

**Check 2: Is API Gateway routing correctly?**
```
Check: http://localhost:8080/api/anti-cheat/violations/test
Should return: 401 (Unauthorized) or data
```

**Check 3: Browser console errors?**
```
Press F12 → Console tab
Look for any JavaScript errors
```

### Issue: Faculty Audit Not Loading

**Check 1: Is auth-service running?**
```
STS Console should show: "Started AuthServiceApplication"
```

**Check 2: Is user logged in as ADMIN?**
```
Check navbar: Should show "👤 username (ADMIN)"
```

**Check 3: Database has audit_logs table?**
```sql
USE auth_db;
SELECT COUNT(*) FROM audit_logs;
```

### Issue: Violations Not Recorded

**Check 1: Is database connection working?**
```
Check service logs for database errors
```

**Check 2: Are tables created?**
```sql
USE evaluation_db;
DESC cheating_violations;
```

**Check 3: Is API endpoint accessible?**
```
POST http://localhost:8080/api/anti-cheat/report-violation
Headers: Authorization: Bearer <token>
```

## 📝 API Testing (Postman)

### Test Anti-Cheat Endpoint

```
POST http://localhost:8080/api/anti-cheat/report-violation
Headers:
  Authorization: Bearer <your_jwt_token>
  Content-Type: application/x-www-form-urlencoded

Body:
  sessionId=1
  username=john_doe
  violationType=COPY_PASTE
  details=Attempted to copy question text

Expected Response:
{
  "message": "Violation recorded",
  "flagged": "false"
}
```

### Test Audit Log Endpoint

```
GET http://localhost:8080/api/audit/user/admin_user
Headers:
  Authorization: Bearer <your_jwt_token>

Expected Response:
[
  {
    "id": 1,
    "username": "admin_user",
    "action": "CREATE_EXAM",
    "details": "Created exam: Java Basics",
    "ipAddress": "192.168.1.100",
    "timestamp": "2024-12-28T10:30:00"
  }
]
```

## 🎯 Key Files to Check

### Backend
- `api-gateway/src/main/resources/application.properties` - Routes configured?
- `api-gateway/src/main/java/com/klu/apigateway/config/CorsConfig.java` - CORS enabled?
- `evaluation-service/src/main/java/com/klu/evaluationservice/service/AntiCheatService.java` - Service exists?
- `auth-service/src/main/java/com/klu/authservice/service/AuditLogService.java` - Service exists?

### Frontend
- `src/pages/TakeExam.js` - Anti-cheat code present?
- `src/pages/admin/FacultyAudit.js` - Dashboard exists?
- `src/components/Navbar.js` - Security Audit link present?
- `src/App.js` - FacultyAudit route configured?

## 📱 User Roles & Access

### STUDENT Role
- Can take exams
- Can view personal dashboard
- Cannot access admin features
- Cannot see other students' data
- Cannot view violations

### ADMIN Role
- Can create exams
- Can manage questions
- Can view all submissions
- Can access Security Audit dashboard
- Can view all violations
- Can view activity logs

## 🔐 Security Checklist

- [x] JWT tokens required for protected routes
- [x] CORS restricted to localhost:3000
- [x] Passwords hashed with BCrypt
- [x] Role-based access control implemented
- [x] All violations logged to database
- [x] All faculty actions logged to database
- [x] IP addresses tracked
- [x] Timestamps recorded
- [x] No demo data (all from database)
- [x] Full-screen lockdown working
- [x] Copy/paste disabled
- [x] Tab switching detected
- [x] Auto-submit on violations

## 📞 Support

### If Something Doesn't Work:

1. **Check STS Console** - Look for error messages
2. **Check Browser Console** - Press F12, look for JavaScript errors
3. **Check Database** - Verify tables exist and have data
4. **Check API Gateway** - Verify routes are configured
5. **Check JWT Token** - Verify token is valid and not expired
6. **Restart Services** - Sometimes a restart fixes issues

### Common Issues & Solutions:

| Issue | Solution |
|-------|----------|
| 401 Unauthorized | Check JWT token, verify it's not expired |
| 404 Not Found | Check API Gateway routes are configured |
| CORS Error | Check CorsConfig.java allows localhost:3000 |
| Database Error | Check MySQL is running, databases exist |
| Anti-cheat not working | Check evaluation-service is running |
| Audit not loading | Check auth-service is running |

---

**Ready to deploy! Follow the Quick Start Commands above.**
