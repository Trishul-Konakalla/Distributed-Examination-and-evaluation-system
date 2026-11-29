# ✅ Final Deployment & Verification Checklist

## Pre-Deployment Checklist

### Backend Services
- [ ] All 7 services have been updated in STS
- [ ] Maven dependencies resolved
- [ ] No compilation errors
- [ ] Database credentials correct in application.properties
- [ ] MySQL server is running
- [ ] All 4 databases created (auth_db, exam_db, submission_db, evaluation_db)

### Frontend
- [ ] npm dependencies installed
- [ ] No TypeScript/JavaScript errors
- [ ] API endpoints configured correctly
- [ ] Environment variables set (if any)

### Database
- [ ] MySQL running on localhost:3306
- [ ] auth_db exists
- [ ] exam_db exists
- [ ] submission_db exists
- [ ] evaluation_db exists
- [ ] User has proper permissions

## Deployment Steps

### Step 1: Start Backend Services (STS)

**Eureka Server (8761)**
- [ ] Right-click eureka-server
- [ ] Maven → Update Project
- [ ] Run As → Spring Boot App
- [ ] Wait for: "Started EurekaServerApplication"
- [ ] Verify: http://localhost:8761 (should show Eureka dashboard)

**API Gateway (8080)**
- [ ] Right-click api-gateway
- [ ] Maven → Update Project
- [ ] Run As → Spring Boot App
- [ ] Wait for: "Started ApiGatewayApplication"
- [ ] Verify: http://localhost:8080 (should be accessible)

**Auth Service (8081)**
- [ ] Right-click auth-service
- [ ] Maven → Update Project
- [ ] Run As → Spring Boot App
- [ ] Wait for: "Started AuthServiceApplication"

**Exam Service (8082)**
- [ ] Right-click exam-service
- [ ] Maven → Update Project
- [ ] Run As → Spring Boot App
- [ ] Wait for: "Started ExamServiceApplication"

**Submission Service (8083)**
- [ ] Right-click submission-service
- [ ] Maven → Update Project
- [ ] Run As → Spring Boot App
- [ ] Wait for: "Started SubmissionServiceApplication"

**Evaluation Service (8084)**
- [ ] Right-click evaluation-service
- [ ] Maven → Update Project
- [ ] Run As → Spring Boot App
- [ ] Wait for: "Started EvaluationServiceApplication"

**Analytics Service (8085)**
- [ ] Right-click analytics-service
- [ ] Maven → Update Project
- [ ] Run As → Spring Boot App
- [ ] Wait for: "Started AnalyticsServiceApplication"

### Step 2: Verify All Services Running

**Eureka Dashboard Check**
- [ ] Open http://localhost:8761
- [ ] Should show 7 services registered
- [ ] All services should have status "UP" (green)
- [ ] Services listed:
  - [ ] AUTH-SERVICE
  - [ ] EXAM-SERVICE
  - [ ] SUBMISSION-SERVICE
  - [ ] EVALUATION-SERVICE
  - [ ] ANALYTICS-SERVICE
  - [ ] API-GATEWAY
  - [ ] EUREKA-SERVER

**API Gateway Check**
- [ ] Open http://localhost:8080
- [ ] Should return some response (not 404)
- [ ] Check logs for any errors

### Step 3: Start Frontend

**Terminal Commands**
```bash
cd c:\SOA project 012\frontend
npm start
```

- [ ] npm start executed successfully
- [ ] No errors in terminal
- [ ] Browser opens to http://localhost:3000
- [ ] Login page displays correctly

## Post-Deployment Verification

### Frontend Functionality
- [ ] Login page loads
- [ ] Register page loads
- [ ] Can register new user
- [ ] Can login with credentials
- [ ] Navbar displays correctly
- [ ] Student sees: Exams, Dashboard, Coding links
- [ ] Admin sees: Manage Exams, Question Bank, Submissions, Analytics, Security Audit links

### Anti-Cheat System
- [ ] Student can start exam
- [ ] Exam enters full-screen mode
- [ ] Copy/paste is blocked (try Ctrl+C)
- [ ] Right-click is disabled
- [ ] F12 is blocked
- [ ] Tab switching is detected
- [ ] Violation counter shows violations
- [ ] After 5 violations, exam auto-submits

### Faculty Audit Dashboard
- [ ] Admin can access "Security Audit" link
- [ ] Dashboard loads without errors
- [ ] Violation statistics display
- [ ] Recent activity feed shows
- [ ] Security settings visible
- [ ] Can see flagged students

### Database Tables
- [ ] cheating_violations table created
- [ ] audit_logs table created
- [ ] Tables have correct schema
- [ ] Can insert data into tables
- [ ] Can query data from tables

## Testing Scenarios

### Test 1: User Registration & Login
```
1. Go to http://localhost:3000
2. Click "Register here"
3. Enter username: test_student
4. Enter password: Test@123
5. Select role: STUDENT
6. Click Register
   ✓ Should show success message
   ✓ Should redirect to login
7. Enter credentials
8. Click Login
   ✓ Should redirect to exam list
   ✓ Navbar should show username
```

### Test 2: Anti-Cheat Copy/Paste
```
1. Login as student
2. Start an exam
3. Try Ctrl+C on question text
   ✓ Should be blocked
   ✓ Violation counter should increment
4. Check faculty dashboard
   ✓ Should show COPY_PASTE violation
```

### Test 3: Anti-Cheat Tab Switching
```
1. Login as student
2. Start an exam
3. Press Alt+Tab to switch tabs
   ✓ Should be flagged
   ✓ Violation counter should increment
4. Return to exam tab
   ✓ Should be flagged again
5. Check faculty dashboard
   ✓ Should show TAB_SWITCH violations
```

### Test 4: Anti-Cheat Auto-Submit
```
1. Login as student
2. Start an exam
3. Trigger 5 violations:
   - Copy/paste
   - Tab switch
   - Right-click
   - Tab switch
   - Right-click
   ✓ After 5th violation, exam should auto-submit
4. Check faculty dashboard
   ✓ Should show all 5 violations
```

### Test 5: Faculty Audit Dashboard
```
1. Login as admin
2. Click "Security Audit" in navbar
   ✓ Dashboard should load
3. View statistics
   ✓ Should show total violations
   ✓ Should show critical violations
   ✓ Should show flagged students
4. View recent activity
   ✓ Should show recent violations
   ✓ Should show severity levels
```

## Troubleshooting

### Issue: Services won't start
**Solution:**
- [ ] Check Java version: `java -version` (should be 21+)
- [ ] Check Maven: `mvn -version` (should be 3.8+)
- [ ] Check MySQL: `mysql -u root -p` (should connect)
- [ ] Check ports: 8761, 8080, 8081-8085 are available
- [ ] Check STS console for error messages

### Issue: Eureka shows services as DOWN
**Solution:**
- [ ] Wait 30 seconds for services to register
- [ ] Check service logs for connection errors
- [ ] Verify Eureka URL in application.properties
- [ ] Restart services in order

### Issue: Frontend can't connect to backend
**Solution:**
- [ ] Check API Gateway is running on 8080
- [ ] Check CORS configuration in CorsConfig.java
- [ ] Check browser console (F12) for errors
- [ ] Verify JWT token is valid
- [ ] Check network tab for failed requests

### Issue: Anti-cheat not working
**Solution:**
- [ ] Check evaluation-service is running
- [ ] Check browser console for JavaScript errors
- [ ] Verify full-screen permission granted
- [ ] Check API Gateway routes include /api/anti-cheat/**
- [ ] Verify database tables created

### Issue: Faculty Audit not loading
**Solution:**
- [ ] Check auth-service is running
- [ ] Verify user is logged in as ADMIN
- [ ] Check audit_logs table exists
- [ ] Verify JWT token has ADMIN role
- [ ] Check browser console for errors

## Performance Verification

### Response Times
- [ ] Login: < 1 second
- [ ] Exam list: < 2 seconds
- [ ] Start exam: < 1 second
- [ ] Submit exam: < 2 seconds
- [ ] Faculty dashboard: < 2 seconds

### Database Performance
- [ ] Queries execute in < 100ms
- [ ] No N+1 query problems
- [ ] Indexes created on frequently queried columns
- [ ] Connection pooling working

### Frontend Performance
- [ ] Page loads in < 3 seconds
- [ ] No memory leaks
- [ ] Smooth animations
- [ ] No lag during exam

## Security Verification

### Authentication
- [ ] JWT tokens generated correctly
- [ ] Tokens expire after 24 hours
- [ ] Refresh tokens work
- [ ] Invalid tokens rejected
- [ ] Passwords hashed with BCrypt

### Authorization
- [ ] Students can't access admin features
- [ ] Admins can access all features
- [ ] Role-based access enforced
- [ ] Protected routes require JWT

### Data Protection
- [ ] Passwords not stored in plaintext
- [ ] Sensitive data encrypted
- [ ] CORS restricted to frontend domain
- [ ] SQL injection prevented
- [ ] XSS protection enabled

### Audit Trail
- [ ] All faculty actions logged
- [ ] IP addresses recorded
- [ ] Timestamps accurate
- [ ] Violations tracked
- [ ] Activity searchable

## Final Sign-Off

### Development Team
- [ ] All code reviewed
- [ ] All tests passed
- [ ] Documentation complete
- [ ] No known bugs
- [ ] Performance acceptable
- [ ] Security verified

### Quality Assurance
- [ ] All test cases passed
- [ ] No critical issues
- [ ] No high-priority issues
- [ ] User acceptance testing done
- [ ] Performance testing done
- [ ] Security testing done

### Deployment
- [ ] All services deployed
- [ ] All databases created
- [ ] All configurations set
- [ ] All endpoints tested
- [ ] All features working
- [ ] Ready for production

## Post-Deployment Monitoring

### Daily Checks
- [ ] All services running
- [ ] No error logs
- [ ] Database backups done
- [ ] Performance metrics normal
- [ ] No security alerts

### Weekly Checks
- [ ] Review audit logs
- [ ] Check for violations
- [ ] Review performance metrics
- [ ] Check database size
- [ ] Review security logs

### Monthly Checks
- [ ] Full security audit
- [ ] Performance optimization
- [ ] Database maintenance
- [ ] Backup verification
- [ ] Disaster recovery test

---

**✅ All checks completed! System is ready for production deployment.**

**Date Deployed:** _______________
**Deployed By:** _______________
**Verified By:** _______________
**Sign-Off:** _______________
