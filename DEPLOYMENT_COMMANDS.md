# Deployment Commands - Quick Reference

## 📋 Copy-Paste Commands for Deployment

---

## 1. DATABASE SETUP

### Create Databases
```sql
CREATE DATABASE auth_db;
CREATE DATABASE exam_db;
CREATE DATABASE submission_db;
CREATE DATABASE evaluation_db;
CREATE DATABASE analytics_db;
```

### Create User
```sql
CREATE USER 'eduassess'@'localhost' IDENTIFIED BY 'SecurePassword@123';
GRANT ALL PRIVILEGES ON auth_db.* TO 'eduassess'@'localhost';
GRANT ALL PRIVILEGES ON exam_db.* TO 'eduassess'@'localhost';
GRANT ALL PRIVILEGES ON submission_db.* TO 'eduassess'@'localhost';
GRANT ALL PRIVILEGES ON evaluation_db.* TO 'eduassess'@'localhost';
GRANT ALL PRIVILEGES ON analytics_db.* TO 'eduassess'@'localhost';
FLUSH PRIVILEGES;
```

### Verify Connection
```bash
mysql -u eduassess -p -h localhost
# Password: SecurePassword@123
SHOW DATABASES;
EXIT;
```

---

## 2. BACKEND BUILD & DEPLOYMENT

### Build All Services
```bash
cd backend
mvn clean install -DskipTests
```

### Start All Services (Windows)
```bash
cd backend
start-all-services.bat
```

### Start All Services (Linux/Mac)
```bash
# Terminal 1 - Eureka Server
cd backend/eureka-server
mvn spring-boot:run

# Terminal 2 - API Gateway
cd backend/api-gateway
mvn spring-boot:run

# Terminal 3 - Auth Service
cd backend/auth-service
mvn spring-boot:run

# Terminal 4 - Exam Service
cd backend/exam-service
mvn spring-boot:run

# Terminal 5 - Submission Service
cd backend/submission-service
mvn spring-boot:run

# Terminal 6 - Evaluation Service
cd backend/evaluation-service
mvn spring-boot:run

# Terminal 7 - Analytics Service
cd backend/analytics-service
mvn spring-boot:run
```

### Stop All Services (Windows)
```bash
cd backend
stop-all-services.bat
```

---

## 3. FRONTEND BUILD & DEPLOYMENT

### Install Dependencies
```bash
cd frontend
npm install
```

### Build for Production
```bash
npm run build
```

### Start Development Server
```bash
npm start
```

### Start Production Server
```bash
npm install -g serve
serve -s build -l 3000
```

---

## 4. VERIFICATION COMMANDS

### Check Eureka Dashboard
```
http://localhost:8761
```

### Check API Gateway
```
http://localhost:8080/swagger-ui.html
```

### Check Frontend
```
http://localhost:3000
```

### Test Health Endpoints
```bash
curl http://localhost:8080/api/auth/health
curl http://localhost:8080/api/exams/health
curl http://localhost:8080/api/submissions/health
curl http://localhost:8080/api/evaluations/health
curl http://localhost:8080/api/analytics/health
```

---

## 5. API TESTING COMMANDS

### Register User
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

### Login
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "Password@123"
  }'
```

### Create Exam (Replace TOKEN with actual JWT)
```bash
curl -X POST http://localhost:8080/api/exams \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{
    "title": "Java Basics",
    "subject": "Programming",
    "durationMinutes": 60,
    "totalMarks": 100
  }'
```

### Get All Exams
```bash
curl http://localhost:8080/api/exams
```

### Get Exam by ID
```bash
curl http://localhost:8080/api/exams/1
```

---

## 6. DATABASE COMMANDS

### Backup Database
```bash
mysqldump -u eduassess -p --all-databases > backup_$(date +%Y%m%d).sql
```

### Restore Database
```bash
mysql -u eduassess -p < backup_20240101.sql
```

### Check Database Size
```bash
mysql -u eduassess -p -e "SELECT table_schema, ROUND(SUM(data_length+index_length)/1024/1024,2) AS size_mb FROM information_schema.tables GROUP BY table_schema;"
```

### View Users Table
```bash
mysql -u eduassess -p -e "USE auth_db; SELECT * FROM users;"
```

### View Audit Logs
```bash
mysql -u eduassess -p -e "USE auth_db; SELECT * FROM audit_logs ORDER BY timestamp DESC LIMIT 10;"
```

---

## 7. TESTING COMMANDS

### Run All Tests
```bash
cd backend/auth-service
mvn test
```

### Run Specific Test Class
```bash
mvn test -Dtest=AuthServiceTest
```

### Run Specific Test Method
```bash
mvn test -Dtest=AuthServiceTest#testLoginSuccess
```

### Run Tests with Coverage
```bash
mvn test jacoco:report
```

### View Test Results
```bash
# Windows
start target/site/jacoco/index.html

# Linux/Mac
open target/site/jacoco/index.html
```

---

## 8. DOCKER COMMANDS (Optional)

### Build Docker Image
```bash
cd backend/auth-service
mvn clean package -DskipTests
docker build -t eduassess/auth-service:1.0 .
```

### Run Docker Container
```bash
docker run -p 8081:8081 eduassess/auth-service:1.0
```

### Docker Compose Up
```bash
docker-compose up -d
```

### Docker Compose Down
```bash
docker-compose down
```

### View Docker Logs
```bash
docker logs -f container_name
```

---

## 9. TROUBLESHOOTING COMMANDS

### Check Port Availability
```bash
# Windows
netstat -an | findstr :8080

# Linux/Mac
lsof -i :8080
```

### Kill Process on Port
```bash
# Windows
taskkill /PID process_id /F

# Linux/Mac
lsof -ti:8080 | xargs kill -9
```

### Check Java Version
```bash
java -version
```

### Check Maven Version
```bash
mvn -version
```

### Check Node Version
```bash
node -v
npm -v
```

### Check MySQL Connection
```bash
mysql -u eduassess -p -h localhost -e "SELECT 1;"
```

### View Service Logs
```bash
# Auth Service
tail -f backend/auth-service/logs/application.log

# Exam Service
tail -f backend/exam-service/logs/application.log
```

---

## 10. PERFORMANCE TESTING

### Load Test with Apache Bench
```bash
# Install Apache Bench
# Windows: choco install apache-httpd
# Linux: sudo apt-get install apache2-utils
# Mac: brew install httpd

# Run load test
ab -n 100 -c 10 http://localhost:8080/api/exams
```

### Load Test with JMeter
```bash
# Download from: https://jmeter.apache.org/
# Run GUI
jmeter

# Run from command line
jmeter -n -t test_plan.jmx -l results.jtl
```

---

## 11. MONITORING COMMANDS

### Monitor CPU & Memory
```bash
# Windows
tasklist /v

# Linux/Mac
top
```

### Monitor Disk Space
```bash
# Windows
dir C:\

# Linux/Mac
df -h
```

### Monitor Network
```bash
# Windows
netstat -an

# Linux/Mac
netstat -an
```

### Monitor MySQL
```bash
mysql -u eduassess -p -e "SHOW PROCESSLIST;"
```

---

## 12. DEPLOYMENT CHECKLIST COMMANDS

### Verify All Services Running
```bash
curl -s http://localhost:8761/eureka/apps | grep -o '"status":"UP"' | wc -l
# Should return: 6
```

### Verify Database Connection
```bash
mysql -u eduassess -p -e "SELECT COUNT(*) FROM information_schema.tables WHERE table_schema IN ('auth_db', 'exam_db', 'submission_db', 'evaluation_db', 'analytics_db');"
# Should return: 20+ tables
```

### Verify Frontend Build
```bash
cd frontend
npm run build
# Should complete without errors
```

### Run Full Test Suite
```bash
cd backend
mvn clean test
# Should show: BUILD SUCCESS
```

---

## 13. QUICK START (All-in-One)

### Complete Setup from Scratch
```bash
# 1. Setup Database (run in MySQL)
# (See section 1 above)

# 2. Build Backend
cd backend
mvn clean install -DskipTests

# 3. Start Backend Services
start-all-services.bat

# 4. Build Frontend
cd ../frontend
npm install
npm run build

# 5. Start Frontend
npm start

# 6. Verify
# Open http://localhost:3000
# Open http://localhost:8761
# Open http://localhost:8080/swagger-ui.html
```

---

## 14. PRODUCTION DEPLOYMENT

### AWS EC2 Deployment
```bash
# SSH into EC2
ssh -i key.pem ubuntu@your-instance-ip

# Install Java
sudo apt update
sudo apt install -y openjdk-21-jdk

# Install MySQL
sudo apt install -y mysql-server

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Clone Repository
git clone <your-repo>
cd SOA\ project\ 012

# Setup Database
mysql -u root -p < database_setup.sql

# Build and Deploy
cd backend
mvn clean install -DskipTests
./start-all-services.bat &

cd ../frontend
npm install
npm run build
npm install -g serve
serve -s build -l 3000 &
```

---

## 15. EMERGENCY COMMANDS

### Rollback to Previous Version
```bash
# Stop all services
stop-all-services.bat

# Restore database
mysql -u eduassess -p < backup_previous.sql

# Restart services
start-all-services.bat
```

### Clear All Data (Development Only)
```bash
mysql -u eduassess -p -e "DROP DATABASE auth_db; DROP DATABASE exam_db; DROP DATABASE submission_db; DROP DATABASE evaluation_db; DROP DATABASE analytics_db;"
# Then recreate databases (see section 1)
```

### Reset Admin Password
```bash
mysql -u eduassess -p -e "USE auth_db; UPDATE users SET password='$2a$10$...' WHERE username='admin';"
```

---

## 16. USEFUL ALIASES (Linux/Mac)

Add to ~/.bashrc or ~/.zshrc:

```bash
# Start all services
alias start-eduassess='cd ~/SOA\ project\ 012/backend && start-all-services.bat'

# Stop all services
alias stop-eduassess='cd ~/SOA\ project\ 012/backend && stop-all-services.bat'

# View logs
alias logs-auth='tail -f ~/SOA\ project\ 012/backend/auth-service/logs/application.log'
alias logs-exam='tail -f ~/SOA\ project\ 012/backend/exam-service/logs/application.log'

# Quick test
alias test-api='curl http://localhost:8080/api/exams'
alias test-eureka='curl http://localhost:8761'
```

---

## 17. ENVIRONMENT VARIABLES

### Set Java Options
```bash
# Windows
set JAVA_OPTS=-Xmx2g -Xms1g

# Linux/Mac
export JAVA_OPTS="-Xmx2g -Xms1g"
```

### Set Database Credentials
```bash
# Windows
set DB_USER=eduassess
set DB_PASSWORD=SecurePassword@123

# Linux/Mac
export DB_USER=eduassess
export DB_PASSWORD=SecurePassword@123
```

---

## 📞 Support

- **Documentation**: See DEPLOYMENT_GUIDE.md
- **API Docs**: http://localhost:8080/swagger-ui.html
- **Postman Collection**: SOA_Online_Examination_System.postman_collection.json
- **Issues**: Check logs in backend/*/logs/

---

**Last Updated**: 2024
**Version**: 1.0

