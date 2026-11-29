# 🚀 Admin Security Implementation - Step-by-Step Guide

## ⚠️ Important: Database Migration Required

The code changes have been made, but you need to update your database schema to see the changes in action.

---

## 📋 Step 1: Stop All Services

```bash
# Stop all running services
# - Eureka Server (port 8761)
# - API Gateway (port 8080)
# - Auth Service (port 8081)
# - Exam Service (port 8082)
# - Submission Service (port 8083)
# - Evaluation Service (port 8084)
# - Analytics Service (port 8085)
# - Frontend (port 3000)
```

---

## 🗄️ Step 2: Run Database Migration

### Option A: Using MySQL Command Line

```bash
# Connect to MySQL
mysql -u root -p

# Run the migration script
source C:\SOA project 012\backend\auth-service\src\main\resources\admin-security-migration.sql
```

### Option B: Using MySQL Workbench

1. Open MySQL Workbench
2. Connect to your MySQL server
3. Open file: `admin-security-migration.sql`
4. Execute the script (Ctrl+Shift+Enter)

### Option C: Using Command Line

```bash
# Navigate to the script location
cd C:\SOA project 012\backend\auth-service\src\main\resources\

# Run the migration
mysql -u root -p auth_db < admin-security-migration.sql
```

### Verify Migration Success

```sql
-- Run this query to verify columns were added
DESCRIBE users;

-- You should see these new columns:
-- - failed_login_attempts
-- - account_locked
-- - locked_until
-- - last_login
-- - last_password_change
-- - password_expires_at
-- - requires_password_change
-- - two_factor_enabled
-- - two_factor_secret
-- - created_at
-- - created_by
-- - is_active
```

---

## 🔧 Step 3: Update Configuration

### Update Admin Approval Code (Optional but Recommended)

**File**: `backend/auth-service/src/main/resources/application.properties`

```properties
# Change from default
admin.approval.code=ADMIN_SECRET_2024

# To something secure (example)
admin.approval.code=YOUR_SECURE_CODE_HERE_2024
```

**Important**: Keep this code secret! Only authorized people should know it.

---

## 🔨 Step 4: Rebuild Auth Service

```bash
# Navigate to auth-service directory
cd C:\SOA project 012\backend\auth-service

# Clean and rebuild
mvn clean package

# Or if using IDE, rebuild the project
```

---

## 🚀 Step 5: Start Services in Order

### 1. Start Eureka Server
```bash
cd C:\SOA project 012\backend\eureka-server
java -jar target/eureka-server-1.0.0.jar
# Or run: mvn spring-boot:run
```

### 2. Start API Gateway
```bash
cd C:\SOA project 012\backend\api-gateway
java -jar target/api-gateway-1.0.0.jar
# Or run: mvn spring-boot:run
```

### 3. Start Auth Service
```bash
cd C:\SOA project 012\backend\auth-service
java -jar target/auth-service-1.0.0.jar
# Or run: mvn spring-boot:run
```

### 4. Start Other Services
```bash
# Exam Service
cd C:\SOA project 012\backend\exam-service
mvn spring-boot:run

# Submission Service
cd C:\SOA project 012\backend\submission-service
mvn spring-boot:run

# Evaluation Service
cd C:\SOA project 012\backend\evaluation-service
mvn spring-boot:run

# Analytics Service
cd C:\SOA project 012\backend\analytics-service
mvn spring-boot:run
```

### 5. Start Frontend
```bash
cd C:\SOA project 012\frontend
npm start
```

---

## ✅ Step 6: Verify Implementation

### Test 1: Register Admin with Approval Code (Should Succeed)

```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin_test",
    "password": "Admin@2024Test",
    "confirmPassword": "Admin@2024Test",
    "role": "ADMIN",
    "email": "admin@test.com",
    "adminApprovalCode": "ADMIN_SECRET_2024"
  }'
```

**Expected Response**:
```json
{
  "message": "User registered successfully!",
  "username": "admin_test",
  "role": "ADMIN",
  "warning": "Admin account created. You must change your password on first login."
}
```

✅ **If you see this, admin security is working!**

---

### Test 2: Register Admin without Approval Code (Should Fail)

```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "hacker",
    "password": "Admin@2024Test",
    "confirmPassword": "Admin@2024Test",
    "role": "ADMIN",
    "email": "hacker@evil.com",
    "adminApprovalCode": "WRONG_CODE"
  }'
```

**Expected Response**:
```json
{
  "error": "Invalid admin approval code. Admin registration denied."
}
```

✅ **If you see this, approval code validation is working!**

---

### Test 3: Register Admin with Weak Password (Should Fail)

```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin_weak",
    "password": "admin123",
    "confirmPassword": "admin123",
    "role": "ADMIN",
    "email": "admin@test.com",
    "adminApprovalCode": "ADMIN_SECRET_2024"
  }'
```

**Expected Response**:
```json
{
  "error": "Password must contain uppercase, lowercase, number, and special character (@$!%*?&)"
}
```

✅ **If you see this, password validation is working!**

---

### Test 4: Admin Login (Should Succeed)

```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin_test",
    "password": "Admin@2024Test"
  }'
```

**Expected Response**:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "username": "admin_test",
  "role": "ADMIN",
  "message": "Login successful! Use the token in Authorization header as: Bearer <token>",
  "warning": "You must change your password on first login."
}
```

✅ **If you see this, admin login is working!**

---

### Test 5: Account Lockout (5 Failed Attempts)

```bash
# Run this 5 times with wrong password
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin_test",
    "password": "WrongPassword"
  }'
```

**After 5 attempts, expected response**:
```json
{
  "error": "Account locked due to too many failed login attempts. Try again in 30 minutes."
}
```

✅ **If you see this, account lockout is working!**

---

## 🔍 Step 7: Verify Database Changes

### Check if columns were added

```sql
-- Connect to MySQL
mysql -u root -p auth_db

-- Run this query
DESCRIBE users;

-- Or this query for more details
SELECT COLUMN_NAME, COLUMN_TYPE, IS_NULLABLE 
FROM INFORMATION_SCHEMA.COLUMNS 
WHERE TABLE_NAME = 'users' 
ORDER BY ORDINAL_POSITION;
```

**You should see these columns**:
- failed_login_attempts
- account_locked
- locked_until
- last_login
- last_password_change
- password_expires_at
- requires_password_change
- two_factor_enabled
- two_factor_secret
- created_at
- created_by
- is_active

---

## 📊 Step 8: Check Admin User in Database

```sql
-- View admin user details
SELECT 
  id,
  username,
  role,
  failed_login_attempts,
  account_locked,
  locked_until,
  last_login,
  last_password_change,
  password_expires_at,
  requires_password_change,
  is_active,
  created_at
FROM users 
WHERE username = 'admin_test';
```

**You should see**:
- failed_login_attempts: 0 (after successful login)
- account_locked: 0 (false)
- last_login: Current timestamp
- password_expires_at: 90 days from now
- requires_password_change: 1 (true) - for new admins
- is_active: 1 (true)

---

## 🎯 Step 9: Test All Features

### Feature 1: Strong Password Requirement
```bash
# Try weak password - should fail
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "test1",
    "password": "weak",
    "confirmPassword": "weak",
    "role": "ADMIN",
    "email": "test@test.com",
    "adminApprovalCode": "ADMIN_SECRET_2024"
  }'
# Expected: Error about password complexity
```

### Feature 2: Email Required for Admin
```bash
# Try without email - should fail
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "test2",
    "password": "Admin@2024Test",
    "confirmPassword": "Admin@2024Test",
    "role": "ADMIN",
    "adminApprovalCode": "ADMIN_SECRET_2024"
  }'
# Expected: Error about email required
```

### Feature 3: Password Confirmation
```bash
# Try mismatched passwords - should fail
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "test3",
    "password": "Admin@2024Test",
    "confirmPassword": "Different@2024",
    "role": "ADMIN",
    "email": "test@test.com",
    "adminApprovalCode": "ADMIN_SECRET_2024"
  }'
# Expected: Error about passwords not matching
```

---

## ✨ Step 10: Celebrate! 🎉

If all tests pass, admin security is now fully implemented!

---

## 🆘 Troubleshooting

### Issue: "Column already exists" error
**Solution**: The columns already exist. This is fine. Continue with the next step.

### Issue: "Unknown column" error in Auth Service
**Solution**: 
1. Verify migration script ran successfully
2. Check database columns: `DESCRIBE users;`
3. Restart Auth Service

### Issue: Admin registration still doesn't require approval code
**Solution**:
1. Verify code changes were compiled: `mvn clean package`
2. Restart Auth Service
3. Check logs for errors

### Issue: Password validation not working
**Solution**:
1. Verify RegisterRequest.java was updated
2. Rebuild: `mvn clean package`
3. Restart Auth Service

### Issue: Account lockout not working
**Solution**:
1. Verify AuthService.java was updated
2. Check database columns exist
3. Rebuild and restart

---

## 📝 Checklist

- [ ] Stopped all services
- [ ] Ran database migration script
- [ ] Updated admin approval code (optional)
- [ ] Rebuilt Auth Service
- [ ] Started all services in order
- [ ] Tested admin registration with approval code
- [ ] Tested admin registration without approval code
- [ ] Tested weak password rejection
- [ ] Tested admin login
- [ ] Tested account lockout
- [ ] Verified database columns
- [ ] Verified admin user in database
- [ ] All tests passing ✅

---

## 📚 Next Steps

1. Read: **ADMIN_SECURITY_GUIDE.md** - Comprehensive guide
2. Read: **ADMIN_SECURITY_SUMMARY.md** - Quick summary
3. Monitor: Admin login logs
4. Plan: Change approval code in production

---

**Status**: ✅ **Implementation Complete**

**Admin Security is Now Active! 🔐**
