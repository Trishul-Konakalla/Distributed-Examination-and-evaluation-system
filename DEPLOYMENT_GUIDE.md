# EduAssess Global - Deployment Guide

## Overview
This guide covers deploying the EduAssess Global microservices platform to production.

---

## Prerequisites

### System Requirements
- **Java**: 21+ (JDK)
- **Node.js**: 16+ with npm 8+
- **MySQL**: 8.0+
- **RAM**: 8GB minimum
- **Disk Space**: 20GB minimum
- **OS**: Windows/Linux/macOS

### Verify Installations
```bash
java -version          # Should show Java 21+
node -v               # Should show Node 16+
npm -v                # Should show npm 8+
mysql --version       # Should show MySQL 8.0+
```

---

## Part 1: Database Setup

### 1. Create Databases
```sql
CREATE DATABASE auth_db;
CREATE DATABASE exam_db;
CREATE DATABASE submission_db;
CREATE DATABASE evaluation_db;
CREATE DATABASE analytics_db;
```

### 2. Create Database User
```sql
CREATE USER 'eduassess'@'localhost' IDENTIFIED BY 'SecurePassword@123';
GRANT ALL PRIVILEGES ON auth_db.* TO 'eduassess'@'localhost';
GRANT ALL PRIVILEGES ON exam_db.* TO 'eduassess'@'localhost';
GRANT ALL PRIVILEGES ON submission_db.* TO 'eduassess'@'localhost';
GRANT ALL PRIVILEGES ON evaluation_db.* TO 'eduassess'@'localhost';
GRANT ALL PRIVILEGES ON analytics_db.* TO 'eduassess'@'localhost';
FLUSH PRIVILEGES;
```

### 3. Verify Connection
```bash
mysql -u eduassess -p -h localhost
# Enter password: SecurePassword@123
# Type: SHOW DATABASES;
```

---

## Part 2: Backend Deployment

### Step 1: Build All Services
```bash
cd backend
mvn clean install -DskipTests
```

**Expected Output**: All services build successfully with `BUILD SUCCESS`

### Step 2: Configure application.properties

Update each service's `application.properties`:

**auth-service** (`backend/auth-service/src/main/resources/application.properties`):
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/auth_db
spring.datasource.username=eduassess
spring.datasource.password=SecurePassword@123
spring.jpa.hibernate.ddl-auto=update
eureka.client.serviceUrl.defaultZone=http://localhost:8761/eureka/
admin.approval.code=ADMIN_SECRET_2024
jwt.secret=your-secret-key-min-32-chars-long-for-production
jwt.expiration=86400000
```

**exam-service** (`backend/exam-service/src/main/resources/application.properties`):
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/exam_db
spring.datasource.username=eduassess
spring.datasource.password=SecurePassword@123
spring.jpa.hibernate.ddl-auto=update
eureka.client.serviceUrl.defaultZone=http://localhost:8761/eureka/
```

**submission-service** (`backend/submission-service/src/main/resources/application.properties`):
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/submission_db
spring.datasource.username=eduassess
spring.datasource.password=SecurePassword@123
spring.jpa.hibernate.ddl-auto=update
eureka.client.serviceUrl.defaultZone=http://localhost:8761/eureka/
```

**evaluation-service** (`backend/evaluation-service/src/main/resources/application.properties`):
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/evaluation_db
spring.datasource.username=eduassess
spring.datasource.password=SecurePassword@123
spring.jpa.hibernate.ddl-auto=update
eureka.client.serviceUrl.defaultZone=http://localhost:8761/eureka/
```

**analytics-service** (`backend/analytics-service/src/main/resources/application.properties`):
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/analytics_db
spring.datasource.username=eduassess
spring.datasource.password=SecurePassword@123
spring.jpa.hibernate.ddl-auto=update
eureka.client.serviceUrl.defaultZone=http://localhost:8761/eureka/
```

### Step 3: Start Services

**Option A: Using Batch Script (Windows)**
```bash
cd backend
start-all-services.bat
```

**Option B: Manual Start (All Platforms)**

Terminal 1 - Eureka Server:
```bash
cd backend/eureka-server
mvn spring-boot:run
# Wait for: "Tomcat started on port(s): 8761"
```

Terminal 2 - API Gateway:
```bash
cd backend/api-gateway
mvn spring-boot:run
# Wait for: "Tomcat started on port(s): 8080"
```

Terminal 3 - Auth Service:
```bash
cd backend/auth-service
mvn spring-boot:run
# Wait for: "Tomcat started on port(s): 8081"
```

Terminal 4 - Exam Service:
```bash
cd backend/exam-service
mvn spring-boot:run
# Wait for: "Tomcat started on port(s): 8082"
```

Terminal 5 - Submission Service:
```bash
cd backend/submission-service
mvn spring-boot:run
# Wait for: "Tomcat started on port(s): 8083"
```

Terminal 6 - Evaluation Service:
```bash
cd backend/evaluation-service
mvn spring-boot:run
# Wait for: "Tomcat started on port(s): 8084"
```

Terminal 7 - Analytics Service:
```bash
cd backend/analytics-service
mvn spring-boot:run
# Wait for: "Tomcat started on port(s): 8085"
```

### Step 4: Verify Backend Services

**Check Eureka Dashboard**:
- Open: http://localhost:8761
- Should show all 6 services registered (green status)

**Check API Gateway**:
- Open: http://localhost:8080/swagger-ui.html
- Should show all API endpoints

**Test Health Endpoints**:
```bash
curl http://localhost:8080/api/auth/health
curl http://localhost:8080/api/exams/health
curl http://localhost:8080/api/submissions/health
curl http://localhost:8080/api/evaluations/health
curl http://localhost:8080/api/analytics/health
```

---

## Part 3: Frontend Deployment

### Step 1: Install Dependencies
```bash
cd frontend
npm install
```

### Step 2: Build for Production
```bash
npm run build
```

**Expected Output**: 
- `build/` folder created
- No errors or warnings

### Step 3: Configure API Endpoint

Edit `frontend/src/services/api.js`:
```javascript
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080/api';
```

Create `.env.production`:
```
REACT_APP_API_URL=http://your-production-domain:8080/api
```

### Step 4: Start Frontend

**Development**:
```bash
npm start
# Opens http://localhost:3000
```

**Production** (using serve):
```bash
npm install -g serve
serve -s build -l 3000
```

---

## Part 4: Production Deployment

### Option A: Docker Deployment

#### 1. Create Dockerfile for Each Service

**backend/auth-service/Dockerfile**:
```dockerfile
FROM openjdk:21-jdk-slim
WORKDIR /app
COPY target/auth-service-0.0.1-SNAPSHOT.jar app.jar
EXPOSE 8081
ENTRYPOINT ["java", "-jar", "app.jar"]
```

#### 2. Build Docker Images
```bash
cd backend/auth-service
mvn clean package -DskipTests
docker build -t eduassess/auth-service:1.0 .
```

Repeat for all services.

#### 3. Create docker-compose.yml
```yaml
version: '3.8'
services:
  mysql:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: root
      MYSQL_USER: eduassess
      MYSQL_PASSWORD: SecurePassword@123
    ports:
      - "3306:3306"
    volumes:
      - mysql_data:/var/lib/mysql

  eureka-server:
    image: eduassess/eureka-server:1.0
    ports:
      - "8761:8761"
    depends_on:
      - mysql

  api-gateway:
    image: eduassess/api-gateway:1.0
    ports:
      - "8080:8080"
    depends_on:
      - eureka-server

  auth-service:
    image: eduassess/auth-service:1.0
    ports:
      - "8081:8081"
    depends_on:
      - eureka-server
      - mysql

  exam-service:
    image: eduassess/exam-service:1.0
    ports:
      - "8082:8082"
    depends_on:
      - eureka-server
      - mysql

  submission-service:
    image: eduassess/submission-service:1.0
    ports:
      - "8083:8083"
    depends_on:
      - eureka-server
      - mysql

  evaluation-service:
    image: eduassess/evaluation-service:1.0
    ports:
      - "8084:8084"
    depends_on:
      - eureka-server
      - mysql

  analytics-service:
    image: eduassess/analytics-service:1.0
    ports:
      - "8085:8085"
    depends_on:
      - eureka-server
      - mysql

  frontend:
    image: eduassess/frontend:1.0
    ports:
      - "3000:3000"
    depends_on:
      - api-gateway

volumes:
  mysql_data:
```

#### 4. Deploy with Docker Compose
```bash
docker-compose up -d
```

### Option B: Cloud Deployment (AWS)

#### 1. Create EC2 Instance
- Instance Type: t3.large (8GB RAM)
- OS: Ubuntu 22.04 LTS
- Security Group: Allow ports 3000, 8080, 8761, 3306

#### 2. Install Dependencies
```bash
sudo apt update
sudo apt install -y openjdk-21-jdk mysql-server nodejs npm
```

#### 3. Deploy Backend
```bash
git clone <your-repo>
cd SOA\ project\ 012/backend
mvn clean install -DskipTests
./start-all-services.bat
```

#### 4. Deploy Frontend
```bash
cd ../frontend
npm install
npm run build
npm install -g serve
serve -s build -l 3000 &
```

#### 5. Configure Nginx (Reverse Proxy)
```bash
sudo apt install -y nginx
```

Create `/etc/nginx/sites-available/eduassess`:
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    location /api {
        proxy_pass http://localhost:8080/api;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
    }
}
```

Enable and restart:
```bash
sudo ln -s /etc/nginx/sites-available/eduassess /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

---

## Part 5: Post-Deployment Verification

### 1. Test All Endpoints

**Register User**:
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

**Login**:
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "Password@123"
  }'
```

**Create Exam** (Admin):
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

### 2. Check Database

```bash
mysql -u eduassess -p
USE auth_db;
SELECT * FROM users;
SELECT * FROM audit_logs;
```

### 3. Monitor Logs

**Backend Logs**:
```bash
tail -f backend/auth-service/logs/application.log
```

**Frontend Console**:
- Open browser DevTools (F12)
- Check Console tab for errors

### 4. Performance Testing

Use Apache JMeter or Postman to test:
- Concurrent user registration
- Exam creation and submission
- Auto-evaluation performance

---

## Part 6: Maintenance & Monitoring

### Daily Tasks
- Check service health: http://localhost:8761
- Monitor database size
- Review error logs

### Weekly Tasks
- Backup database
- Review performance metrics
- Check disk space

### Monthly Tasks
- Update dependencies
- Security patches
- Performance optimization

### Backup Database
```bash
mysqldump -u eduassess -p --all-databases > backup_$(date +%Y%m%d).sql
```

### Restore Database
```bash
mysql -u eduassess -p < backup_20240101.sql
```

---

## Part 7: Troubleshooting

### Service Won't Start
```bash
# Check port availability
netstat -an | grep 8080

# Kill process on port
lsof -ti:8080 | xargs kill -9
```

### Database Connection Error
```bash
# Test MySQL connection
mysql -u eduassess -p -h localhost
# Enter password: SecurePassword@123
```

### Frontend Can't Connect to Backend
- Check API Gateway is running: http://localhost:8080
- Check CORS configuration
- Check firewall rules

### High Memory Usage
```bash
# Increase JVM heap size
export JAVA_OPTS="-Xmx2g -Xms1g"
mvn spring-boot:run
```

---

## Part 8: Security Checklist

- [ ] Change default admin approval code
- [ ] Update JWT secret key
- [ ] Enable HTTPS/SSL
- [ ] Configure firewall rules
- [ ] Set up database backups
- [ ] Enable audit logging
- [ ] Configure rate limiting
- [ ] Set up monitoring alerts
- [ ] Regular security patches
- [ ] Database encryption

---

## Part 9: Rollback Procedure

If deployment fails:

```bash
# Stop all services
stop-all-services.bat

# Restore previous database backup
mysql -u eduassess -p < backup_previous.sql

# Restart services
start-all-services.bat
```

---

## Support & Documentation

- **API Docs**: http://localhost:8080/swagger-ui.html
- **Eureka Dashboard**: http://localhost:8761
- **Frontend**: http://localhost:3000
- **Postman Collection**: SOA_Online_Examination_System.postman_collection.json

---

## Deployment Checklist

- [ ] All databases created
- [ ] Database user configured
- [ ] All services built successfully
- [ ] application.properties updated for all services
- [ ] All 7 backend services running
- [ ] Eureka shows all services registered
- [ ] API Gateway responding
- [ ] Frontend built and running
- [ ] All endpoints tested
- [ ] Database backups configured
- [ ] Monitoring setup complete
- [ ] Security checklist completed

---

## Success Indicators

✅ All 7 services running on correct ports
✅ Eureka Dashboard shows all services (green)
✅ API Gateway responding at http://localhost:8080
✅ Frontend accessible at http://localhost:3000
✅ User registration working
✅ Login with JWT token working
✅ Exam creation and submission working
✅ Auto-evaluation working
✅ Analytics dashboard working
✅ Database persisting data correctly

---

## Next Steps

1. ✅ Deploy to staging environment
2. ✅ Run integration tests
3. ✅ Performance testing
4. ✅ Security audit
5. ✅ Deploy to production
6. ✅ Monitor and maintain

---

**Deployment Date**: _______________
**Deployed By**: _______________
**Environment**: _______________
**Status**: ✅ READY FOR PRODUCTION

