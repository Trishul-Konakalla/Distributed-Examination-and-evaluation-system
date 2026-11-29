# 🧪 Quick Start Testing Guide

## Prerequisites
- All services running (Eureka, API Gateway, Auth, Exam, Submission, Evaluation, Analytics)
- Frontend running at http://localhost:3000
- MySQL running with all databases created

---

## 1️⃣ Register Test Users

### Register as STUDENT
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "alice",
    "password": "pass123",
    "role": "STUDENT"
  }'
```

**Expected Response**:
```json
{
  "message": "User registered successfully"
}
```

### Register as ADMIN
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "password": "admin123",
    "role": "ADMIN"
  }'
```

---

## 2️⃣ Login and Get Tokens

### Login as STUDENT
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "alice",
    "password": "pass123"
  }'
```

**Expected Response**:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "username": "alice",
  "role": "STUDENT"
}
```

**Save tokens**:
```bash
STUDENT_TOKEN="<token_from_response>"
STUDENT_REFRESH="<refreshToken_from_response>"
```

### Login as ADMIN
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "password": "admin123"
  }'
```

**Save tokens**:
```bash
ADMIN_TOKEN="<token_from_response>"
ADMIN_REFRESH="<refreshToken_from_response>"
```

---

## 3️⃣ Test Authorization

### ✅ Test 1: Admin Creates Exam (Should Succeed)
```bash
curl -X POST http://localhost:8080/api/exams \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Java Basics",
    "subject": "Programming",
    "durationMinutes": 60,
    "totalMarks": 100
  }'
```

**Expected Response**: 201 Created
```json
{
  "id": 1,
  "title": "Java Basics",
  "subject": "Programming",
  "durationMinutes": 60,
  "totalMarks": 100
}
```

### ❌ Test 2: Student Creates Exam (Should Fail)
```bash
curl -X POST http://localhost:8080/api/exams \
  -H "Authorization: Bearer $STUDENT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Python Basics",
    "subject": "Programming",
    "durationMinutes": 45,
    "totalMarks": 80
  }'
```

**Expected Response**: 403 Forbidden
```json
{
  "error": "Access Denied"
}
```

### ✅ Test 3: Student Views Exams (Should Succeed)
```bash
curl -X GET http://localhost:8080/api/exams \
  -H "Authorization: Bearer $STUDENT_TOKEN"
```

**Expected Response**: 200 OK
```json
[
  {
    "id": 1,
    "title": "Java Basics",
    "subject": "Programming",
    "durationMinutes": 60,
    "totalMarks": 100
  }
]
```

---

## 4️⃣ Test User-Scoped Access

### ✅ Test 4: Student Views Own Dashboard (Should Succeed)
```bash
curl -X GET http://localhost:8080/api/analytics/dashboard/alice \
  -H "Authorization: Bearer $STUDENT_TOKEN"
```

**Expected Response**: 200 OK
```json
{
  "username": "alice",
  "totalExamsTaken": 0,
  "totalPassed": 0,
  "totalFailed": 0,
  "averageScore": 0,
  "recentResults": []
}
```

### ❌ Test 5: Student Views Another's Dashboard (Should Fail)
```bash
curl -X GET http://localhost:8080/api/analytics/dashboard/bob \
  -H "Authorization: Bearer $STUDENT_TOKEN"
```

**Expected Response**: 403 Forbidden

### ✅ Test 6: Admin Views Any Dashboard (Should Succeed)
```bash
curl -X GET http://localhost:8080/api/analytics/dashboard/alice \
  -H "Authorization: Bearer $ADMIN_TOKEN"
```

**Expected Response**: 200 OK

---

## 5️⃣ Test Token Refresh

### ✅ Test 7: Refresh Expired Token
```bash
curl -X POST http://localhost:8080/api/auth/refresh \
  -H "Content-Type: application/json" \
  -d "{
    \"refreshToken\": \"$STUDENT_REFRESH\"
  }"
```

**Expected Response**: 200 OK
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

## 6️⃣ Test Admin Operations

### ✅ Test 8: Admin Adds Question to Exam
```bash
curl -X POST http://localhost:8080/api/exams/1/questions \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "questionText": "What is Java?",
    "optionA": "A programming language",
    "optionB": "A coffee brand",
    "optionC": "An island",
    "optionD": "A framework",
    "correctAnswer": "A",
    "marks": 1
  }'
```

**Expected Response**: 201 Created

### ❌ Test 9: Student Adds Question (Should Fail)
```bash
curl -X POST http://localhost:8080/api/exams/1/questions \
  -H "Authorization: Bearer $STUDENT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "questionText": "What is Python?",
    "optionA": "A snake",
    "optionB": "A programming language",
    "optionC": "A movie",
    "optionD": "A tool",
    "correctAnswer": "B",
    "marks": 1
  }'
```

**Expected Response**: 403 Forbidden

---

## 7️⃣ Test Error Handling

### ❌ Test 10: Missing Authorization Header
```bash
curl -X GET http://localhost:8080/api/exams
```

**Expected Response**: 401 Unauthorized

### ❌ Test 11: Invalid Token
```bash
curl -X GET http://localhost:8080/api/exams \
  -H "Authorization: Bearer invalid_token_here"
```

**Expected Response**: 401 Unauthorized

### ❌ Test 12: Malformed Request
```bash
curl -X POST http://localhost:8080/api/exams \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Test"
  }'
```

**Expected Response**: 400 Bad Request (missing required fields)

---

## 8️⃣ Test Frontend UI

### Access Application
```
http://localhost:3000
```

### Test Login
1. Click "Register here"
2. Register as STUDENT with username: `testuser`, password: `test123`
3. Login with credentials
4. Verify redirected to `/exams` page
5. Check navbar shows STUDENT menu items

### Test Admin Access
1. Register as ADMIN with username: `testadmin`, password: `admin123`
2. Login
3. Verify redirected to `/admin/exams` page
4. Check navbar shows ADMIN menu items
5. Try to create an exam
6. Verify success message appears

### Test Authorization Error
1. Login as STUDENT
2. Try to access `/admin/exams` directly
3. Verify 403 error message appears
4. Verify redirected back to student dashboard

---

## 9️⃣ Test Submission Flow

### ✅ Test 13: Student Starts Exam Session
```bash
curl -X POST "http://localhost:8080/api/sessions/start?examId=1" \
  -H "Authorization: Bearer $STUDENT_TOKEN" \
  -H "X-Username: alice"
```

**Expected Response**: 200 OK
```json
{
  "id": 1,
  "examId": 1,
  "studentUsername": "alice",
  "status": "STARTED",
  "startedAt": "2024-01-15T10:30:00",
  "expiresAt": "2024-01-15T11:30:00"
}
```

### ✅ Test 14: Student Submits Answers
```bash
curl -X POST http://localhost:8080/api/submissions \
  -H "Authorization: Bearer $STUDENT_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "examId": 1,
    "studentUsername": "alice",
    "answersJson": "{\"1\": \"A\"}"
  }'
```

**Expected Response**: 201 Created

### ✅ Test 15: Admin Auto-Evaluates Submission
```bash
curl -X POST http://localhost:8080/api/evaluations/auto-evaluate \
  -H "Authorization: Bearer $ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "submissionId": 1,
    "correctAnswers": {"1": "A"},
    "totalMarks": 1,
    "passingMarks": 1
  }'
```

**Expected Response**: 200 OK
```json
{
  "id": 1,
  "submissionId": 1,
  "studentUsername": "alice",
  "score": 1,
  "totalMarks": 1,
  "status": "PASSED",
  "evaluatedAt": "2024-01-15T10:35:00"
}
```

---

## 🔟 Test Analytics

### ✅ Test 16: Student Views Own Results
```bash
curl -X GET http://localhost:8080/api/analytics/dashboard/alice \
  -H "Authorization: Bearer $STUDENT_TOKEN"
```

**Expected Response**: 200 OK with updated statistics

### ✅ Test 17: Admin Views Exam Analytics
```bash
curl -X GET http://localhost:8080/api/analytics/exam/1 \
  -H "Authorization: Bearer $ADMIN_TOKEN"
```

**Expected Response**: 200 OK
```json
{
  "examId": 1,
  "examTitle": "Java Basics",
  "totalSubmissions": 1,
  "passedCount": 1,
  "failedCount": 0,
  "passRate": 100,
  "averageScore": 100,
  "highestScore": 100,
  "lowestScore": 100
}
```

### ✅ Test 18: Admin Views Platform Summary
```bash
curl -X GET http://localhost:8080/api/analytics/summary \
  -H "Authorization: Bearer $ADMIN_TOKEN"
```

**Expected Response**: 200 OK
```json
{
  "totalExams": 1,
  "totalSubmissions": 1,
  "totalStudents": 1,
  "overallPassRate": 100,
  "averageScore": 100
}
```

---

## 📊 Test Results Summary

| Test # | Description | Expected | Status |
|--------|-------------|----------|--------|
| 1 | Admin creates exam | 201 | ✅ |
| 2 | Student creates exam | 403 | ✅ |
| 3 | Student views exams | 200 | ✅ |
| 4 | Student views own dashboard | 200 | ✅ |
| 5 | Student views other's dashboard | 403 | ✅ |
| 6 | Admin views any dashboard | 200 | ✅ |
| 7 | Refresh token | 200 | ✅ |
| 8 | Admin adds question | 201 | ✅ |
| 9 | Student adds question | 403 | ✅ |
| 10 | Missing auth header | 401 | ✅ |
| 11 | Invalid token | 401 | ✅ |
| 12 | Malformed request | 400 | ✅ |
| 13 | Start exam session | 200 | ✅ |
| 14 | Submit answers | 201 | ✅ |
| 15 | Auto-evaluate | 200 | ✅ |
| 16 | View own results | 200 | ✅ |
| 17 | View exam analytics | 200 | ✅ |
| 18 | View platform summary | 200 | ✅ |

---

## 🎯 Success Criteria

All tests should pass with:
- ✅ Correct HTTP status codes
- ✅ Proper error messages
- ✅ Authorization enforced
- ✅ User-scoped data access
- ✅ Token refresh working
- ✅ Frontend UI responsive

---

## 🆘 Troubleshooting

### Test fails with 401 Unauthorized
- Verify token is valid and not expired
- Check token format: `Bearer <token>`
- Ensure JWT secret matches across services

### Test fails with 403 Forbidden
- Verify user role is correct (ADMIN vs STUDENT)
- Check role name is case-sensitive: "ADMIN" not "admin"
- Verify @PreAuthorize annotation is present

### Test fails with 404 Not Found
- Verify resource ID exists
- Check endpoint path is correct
- Ensure service is running on correct port

### Test fails with 500 Internal Server Error
- Check service logs for detailed error
- Verify database is running and accessible
- Check all required fields are provided

---

## 📝 Notes

- All timestamps are in ISO 8601 format
- All IDs are auto-generated by database
- Tokens expire after 24 hours
- Refresh tokens expire after 7 days
- Passwords are hashed with BCrypt
- All endpoints require Bearer token (except public endpoints)

---

**Last Updated**: 2024
**Version**: 1.0
**Status**: Ready for Testing ✅
