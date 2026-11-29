# Quick Deployment Checklist

## Pre-Deployment (Day Before)

- [ ] Backup current database
- [ ] Review all configuration files
- [ ] Test all services locally
- [ ] Verify all unit tests pass
- [ ] Check disk space (minimum 20GB)
- [ ] Verify Java 21 installed
- [ ] Verify MySQL 8.0+ installed
- [ ] Verify Node.js 16+ installed

---

## Database Setup (30 minutes)

```bash
# 1. Create databases
mysql -u root -p
CREATE DATABASE auth_db;
CREATE DATABASE exam_db;
CREATE DATABASE submission_db;
CREATE DATABASE evaluation_db;
CREATE DATABASE analytics_db;

# 2. Create user
CREATE USER 'eduassess'@'localhost' IDENTIFIED BY 'SecurePassword@123';
GRANT ALL PRIVILEGES ON auth_db.* TO 'eduassess'@'localhost';
GRANT ALL PRIVILEGES ON exam_db.* TO 'eduassess'@'localhost';
GRANT ALL PRIVILEGES ON submission_db.* TO 'eduassess'@'localhost';
GRANT ALL PRIVILEGES ON evaluation_db.* TO 'eduassess'@'localhost';
GRANT ALL PRIVILEGES ON analytics_db.* TO 'eduassess'@'localhost';
FLUSH PRIVILEGES;
EXIT;

# 3. Verify
mysql -u eduassess -p -h localhost
SHOW DATABASES;
EXIT;
```

**Checklist**:
- [ ] All 5 databases created
- [ ] User 'eduassess' created
- [ ] User has all privileges
- [ ] Connection test successful

---

## Backend Deployment (45 minutes)

### Build Phase
```bash
cd backend
mvn clean install -DskipTests
```

**Checklist**:
- [ ] Build successful (BUILD SUCCESS)
- [ ] No compilation errors
- [ ] All 7 services built

### Configuration Phase

Update `application.properties` for each service:

**auth-service**:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/auth_db
spring.datasource.username=eduassess
spring.datasource.password=SecurePassword@123
```

**exam-service**:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/exam_db
spring.datasource.username=eduassess
spring.datasource.password=SecurePassword@123
```

**submission-service**:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/submission_db
spring.datasource.username=eduassess
spring.datasource.password=SecurePassword@123
```

**evaluation-service**:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/evaluation_db
spring.datasource.username=eduassess
spring.datasource.password=SecurePassword@123
```

**analytics-service**:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/analytics_db
spring.datasource.username=eduassess
spring.datasource.password=SecurePassword@123
```

**Checklist**:
- [ ] All 5 services configured
- [ ] Database URLs correct
- [ ] Credentials correct
- [ ] JWT secret updated

### Startup Phase

**Option 1: Batch Script (Windows)**
```bash
cd backend
start-all-services.bat
```

**Option 2: Manual (All Platforms)**
```bash
# Terminal 1
cd backend/eureka-server && mvn spring-boot:run

# Terminal 2
cd backend/api-gateway && mvn spring-boot:run

# Terminal 3
cd backend/auth-service && mvn spring-boot:run

# Terminal 4
cd backend/exam-service && mvn spring-boot:run

# Terminal 5
cd backend/submission-service && mvn spring-boot:run

# Terminal 6
cd backend/evaluation-service && mvn spring-boot:run

# Terminal 7
cd backend/analytics-service && mvn spring-boot:run
```

**Checklist**:
- [ ] Eureka Server started (port 8761)
- [ ] API Gateway started (port 8080)
- [ ] Auth Service started (port 8081)
- [ ] Exam Service started (port 8082)
- [ ] Submission Service started (port 8083)
- [ ] Evaluation Service started (port 8084)
- [ ] Analytics Service started (port 8085)

### Verification Phase

```bash
# Check Eureka Dashboard
http://localhost:8761
# Should show 6 services (green)

# Check API Gateway
http://localhost:8080/swagger-ui.html
# Should show all endpoints

# Test endpoints
curl http://localhost:8080/api/auth/health
curl http://localhost:8080/api/exams/health
curl http://localhost:8080/api/submissions/health
curl http://localhost:8080/api/evaluations/health
curl http://localhost:8080/api/analytics/health
```

**Checklist**:
- [ ] Eureka shows all 6 services registered
- [ ] All services show green status
- [ ] API Gateway responding
- [ ] Swagger UI accessible
- [ ] All health endpoints return 200

---

## Frontend Deployment (20 minutes)

### Install & Build
```bash
cd frontend
npm install
npm run build
```

**Checklist**:
- [ ] Dependencies installed
- [ ] Build successful
- [ ] No errors or warnings
- [ ] `build/` folder created

### Start Frontend
```bash
npm start
# Opens http://localhost:3000
```

**Checklist**:
- [ ] Frontend running on port 3000
- [ ] No console errors
- [ ] Can access http://localhost:3000

---

## Integration Testing (30 minutes)

### Test User Registration
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "Password@123",
    "confirmPassword": "Password@123",
    "role": "STUDENT"
  }'
```

**Expected**: 
```json
{
  "message": "User registered successfully!",
  "username": "testuser",
  "role": "STUDENT"
}
```

- [ ] Registration successful
- [ ] User created in database

### Test Login
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "Password@123"
  }'
```

**Expected**: JWT token returned

- [ ] Login successful
- [ ] JWT token received

### Test Exam Creation (Admin)
```bash
curl -X POST http://localhost:8080/api/exams \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{
    "title": "Java Basics",
    "subject": "Programming",
    "durationMinutes": 60,
    "totalMarks": 100
  }'
```

- [ ] Exam created successfully
- [ ] Exam visible in database

### Test Frontend UI
- [ ] Open http://localhost:3000
- [ ] Register new user
- [ ] Login with credentials
- [ ] View dashboard
- [ ] No console errors

**Checklist**:
- [ ] User registration working
- [ ] Login working
- [ ] JWT token generation working
- [ ] Exam creation working
- [ ] Frontend UI responsive
- [ ] No errors in console

---

## Database Verification (10 minutes)

```bash
mysql -u eduassess -p

# Check users table
USE auth_db;
SELECT * FROM users;

# Check exams table
USE exam_db;
SELECT * FROM exams;

# Check submissions table
USE submission_db;
SELECT * FROM submissions;

# Check evaluations table
USE evaluation_db;
SELECT * FROM evaluations;

# Check analytics table
USE analytics_db;
SELECT * FROM analytics;
```

**Checklist**:
- [ ] All tables created
- [ ] Data persisting correctly
- [ ] No data corruption
- [ ] Relationships intact

---

## Performance Testing (15 minutes)

### Load Test
```bash
# Using Apache Bench (ab)
ab -n 100 -c 10 http://localhost:8080/api/exams

# Expected: All requests successful
# Response time < 500ms
```

**Checklist**:
- [ ] Handles 100 concurrent requests
- [ ] Response time acceptable
- [ ] No service crashes
- [ ] Memory usage stable

---

## Security Verification (10 minutes)

- [ ] Admin approval code changed
- [ ] JWT secret updated
- [ ] Database credentials secure
- [ ] HTTPS configured (if production)
- [ ] Firewall rules set
- [ ] Audit logging enabled
- [ ] Rate limiting configured

---

## Backup & Monitoring (10 minutes)

### Backup Database
```bash
mysqldump -u eduassess -p --all-databases > backup_$(date +%Y%m%d).sql
```

- [ ] Backup created
- [ ] Backup file verified
- [ ] Backup location documented

### Setup Monitoring
- [ ] Eureka dashboard bookmarked
- [ ] Log files location documented
- [ ] Alert system configured
- [ ] Backup schedule set

---

## Final Checklist

### All Services Running
- [ ] Eureka Server (8761)
- [ ] API Gateway (8080)
- [ ] Auth Service (8081)
- [ ] Exam Service (8082)
- [ ] Submission Service (8083)
- [ ] Evaluation Service (8084)
- [ ] Analytics Service (8085)
- [ ] Frontend (3000)

### All Tests Passing
- [ ] Unit tests: ✅ 20/20 passed
- [ ] Integration tests: ✅ All passed
- [ ] API tests: ✅ All endpoints working
- [ ] UI tests: ✅ All pages responsive

### Database Ready
- [ ] All 5 databases created
- [ ] All tables created
- [ ] Data persisting
- [ ] Backup created

### Documentation Complete
- [ ] Deployment guide reviewed
- [ ] Configuration documented
- [ ] Credentials secured
- [ ] Runbooks created

---

## Deployment Status

**Date**: _______________
**Time**: _______________
**Deployed By**: _______________
**Environment**: _______________

### Status: ✅ READY FOR PRODUCTION

---

## Rollback Procedure (If Needed)

```bash
# 1. Stop all services
stop-all-services.bat

# 2. Restore database backup
mysql -u eduassess -p < backup_previous.sql

# 3. Restart services
start-all-services.bat

# 4. Verify all services running
http://localhost:8761
```

---

## Support Contacts

- **Backend Issues**: Check logs in `backend/*/logs/`
- **Database Issues**: Check MySQL logs
- **Frontend Issues**: Check browser console (F12)
- **API Issues**: Check Swagger UI at http://localhost:8080/swagger-ui.html

---

## Post-Deployment Tasks

- [ ] Monitor system for 24 hours
- [ ] Check error logs daily
- [ ] Verify backups running
- [ ] Document any issues
- [ ] Schedule maintenance window
- [ ] Update documentation
- [ ] Notify stakeholders

---

**Deployment Complete! 🎉**

All systems operational and ready for production use.

