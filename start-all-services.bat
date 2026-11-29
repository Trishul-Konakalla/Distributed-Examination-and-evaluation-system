@echo off
echo ========================================================
echo   Starting SOA Online Examination Microservices System
echo ========================================================

echo [1/7] Starting Eureka Discovery Server (Port 8761)...
start "Eureka Server [8761]" cmd /k "cd /d c:\SOA project 012\backend\eureka-server && .\mvnw.cmd spring-boot:run"

echo Waiting 15 seconds for Eureka Server to initialize...
timeout /t 15 /nobreak >nul

echo [2/7] Starting API Gateway (Port 8080)...
start "API Gateway [8080]" cmd /k "cd /d c:\SOA project 012\backend\api-gateway && .\mvnw.cmd spring-boot:run"

echo [3/7] Starting Auth Service (Port 8081)...
start "Auth Service [8081]" cmd /k "cd /d c:\SOA project 012\backend\auth-service && .\mvnw.cmd spring-boot:run"

echo [4/7] Starting Exam Service (Port 8082)...
start "Exam Service [8082]" cmd /k "cd /d c:\SOA project 012\backend\exam-service && .\mvnw.cmd spring-boot:run"

echo [5/7] Starting Submission Service (Port 8083)...
start "Submission Service [8083]" cmd /k "cd /d c:\SOA project 012\backend\submission-service && .\mvnw.cmd spring-boot:run"

echo [6/7] Starting Evaluation Service (Port 8084)...
start "Evaluation Service [8084]" cmd /k "cd /d c:\SOA project 012\backend\evaluation-service && .\mvnw.cmd spring-boot:run"

echo [7/7] Starting Analytics Service (Port 8085)...
start "Analytics Service [8085]" cmd /k "cd /d c:\SOA project 012\backend\analytics-service && .\mvnw.cmd spring-boot:run"

echo ========================================================
echo   All 7 services launched in separate windows!
echo   Eureka Dashboard  : http://localhost:8761
echo   API Gateway       : http://localhost:8080
echo   Auth Service      : http://localhost:8081/swagger-ui.html
echo   Exam Service      : http://localhost:8082/swagger-ui.html
echo   Submission Service: http://localhost:8083/swagger-ui.html
echo   Evaluation Service: http://localhost:8084/swagger-ui.html
echo   Analytics Service : http://localhost:8085/swagger-ui.html
echo ========================================================
pause
