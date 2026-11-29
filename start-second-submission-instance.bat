@echo off
echo ========================================================
echo   Starting Second Instance of SUBMISSION-SERVICE
echo   Port: 8085 (To demonstrate Round-Robin Load Balancing)
echo ========================================================

cd /d "c:\SOA project 012\submission-service"
.\mvnw.cmd spring-boot:run -Dspring-boot.run.arguments="--server.port=8085"

pause
