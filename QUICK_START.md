# EduAssess Global - Quick Reference Guide

## 🚀 Start Everything in 2 Steps

### Step 1: Start Backend Services
```bash
cd "c:\SOA project 012"
start-all-services.bat
```
Wait 30 seconds for all services to initialize.

### Step 2: Start Frontend
```bash
cd "c:\SOA project 012\frontend"
npm install  # First time only
npm start
```

---

## 🌐 Access Points

| Service | URL | Purpose |
|---------|-----|---------|
| Frontend | http://localhost:3000 | React app |
| API Gateway | http://localhost:8080 | Backend entry point |
| Eureka Dashboard | http://localhost:8761 | Service registry |
| Swagger UI | http://localhost:8080/swagger-ui.html | API documentation |

---

## 👤 Test Accounts

### Create Test Users
1. Go to http://localhost:3000
2. Click "Register"
3. Create accounts:
   - **Student**: username=`alice`, password=`pass123`, role=`STUDENT`
   - **Admin**: username=`admin`, password=`admin123`, role=`ADMIN`

---

## 📋 Typical Workflow

### As Admin
1. Login with admin account
2. Go to "Manage Exams"
3. Create an exam (e.g., "Java Basics", 60 min, 100 marks)
4. Add questions with multiple choice options
5. Go to "Question Bank" to manage reusable questions
6. Go to "Submissions" to view student submissions
7. Click "Auto Evaluate" to evaluate submissions
8. Go to "Analytics" to view statistics

### As Student
1. Login with student account
2. Go to "Exams"
3. Click "Start Exam" on any exam
4. Answer questions within the time limit
5. Click "Submit Exam" before time expires
6. Go to "Dashboard" to see results
7. Go to "Coding" to submit code for evaluation

---

## 🔧 Troubleshooting

### Services won't start
- Check Java 21: `java -version`
- Check MySQL is running
- Check ports 8761-8085 are free

### Frontend can't connect
- Ensure backend services are running
- Check API Gateway is on port 8080
- Clear browser cache and reload

### Database errors
- Verify MySQL credentials in `application.properties`
- Ensure databases exist
- Check MySQL is running

### Port already in use
- Change port in `application.properties`
- Or kill process using the port

---

## 📁 Project Structure

```
SOA project 012/
├── backend/              # All microservices
│   ├── eureka-server/
│   ├── api-gateway/
│   ├── auth-service/
│   ├── exam-service/
│   ├── submission-service/
│   ├── evaluation-service/
│   ├── analytics-service/
│   └── start-all-services.bat
├── frontend/             # React app
│   ├── src/
│   ├── public/
│   └── package.json
└── README.md
```

---

## 🔑 Key Features

✅ JWT Authentication with refresh tokens  
✅ Real-time timed exams with countdown  
✅ Automated MCQ evaluation  
✅ Code submission with test cases  
✅ Student dashboard with statistics  
✅ Admin analytics and reporting  
✅ Question bank management  
✅ Microservices architecture  
✅ Service discovery & load balancing  

---

## 📚 Documentation

- **Main README**: `README.md`
- **Backend Docs**: `backend/README.md`
- **Frontend Docs**: `frontend/README.md`
- **Project Summary**: `PROJECT_COMPLETION_SUMMARY.md`
- **API Docs**: http://localhost:8080/swagger-ui.html

---

## 🧪 Testing with Postman

1. Import: `SOA_Online_Examination_System.postman_collection.json`
2. Set base URL: `http://localhost:8080`
3. Test endpoints:
   - Register user
   - Login (save token)
   - Create exam
   - Add questions
   - Start session
   - Submit answers
   - Auto-evaluate
   - View analytics

---

## 💡 Tips

- **First time?** Start with admin account to create exams
- **Test exams?** Use short duration (5 min) for quick testing
- **Check logs?** Each service logs to its terminal window
- **API docs?** Visit Swagger UI for interactive testing
- **Refresh token?** Automatically handled by frontend

---

## 🆘 Need Help?

1. Check service logs in terminal windows
2. Visit Swagger UI for API documentation
3. Review README files for detailed info
4. Check Postman collection for example requests

---

**Happy Testing! 🎉**
