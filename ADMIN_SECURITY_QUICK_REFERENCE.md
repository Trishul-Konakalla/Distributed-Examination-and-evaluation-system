# 🚀 Admin Security - Quick Reference Card

## ⚡ Quick Start (5 Minutes)

### 1. Run Migration Script
```bash
mysql -u root -p auth_db < C:\SOA project 012\backend\auth-service\src\main\resources\admin-security-migration.sql
```

### 2. Rebuild Auth Service
```bash
cd C:\SOA project 012\backend\auth-service
mvn clean package
```

### 3. Restart Auth Service
```bash
java -jar target/auth-service-1.0.0.jar
```

### 4. Test Admin Registration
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

✅ **Done! Admin security is now active.**

---

## 🔐 Security Features

| Feature | Details |
|---------|---------|
| **Approval Code** | Required to register as ADMIN |
| **Password** | 8+ chars, uppercase, lowercase, number, special char |
| **Email** | Required for admin accounts |
| **Account Lockout** | 5 failed attempts → 30 min lockout |
| **Password Expiry** | 90 days |
| **Login Logging** | All admin logins logged |
| **Forced Password Change** | Required on first login |

---

## 📋 Admin Registration

### Valid Request
```json
{
  "username": "admin_user",
  "password": "Admin@2024Secure",
  "confirmPassword": "Admin@2024Secure",
  "role": "ADMIN",
  "email": "admin@company.com",
  "adminApprovalCode": "ADMIN_SECRET_2024"
}
```

### Invalid Requests
```json
// Missing approval code
{
  "error": "Invalid admin approval code. Admin registration denied."
}

// Weak password
{
  "error": "Password must contain uppercase, lowercase, number, and special character (@$!%*?&)"
}

// Missing email
{
  "error": "Email is required for admin registration."
}

// Passwords don't match
{
  "error": "Passwords do not match."
}
```

---

## 🔑 Admin Login

### Successful Login
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin_user",
    "password": "Admin@2024Secure"
  }'
```

**Response**:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "username": "admin_user",
  "role": "ADMIN",
  "message": "Login successful!"
}
```

### Account Locked
```json
{
  "error": "Account locked due to too many failed login attempts. Try again in 30 minutes."
}
```

### Password Expired
```json
{
  "error": "Password has expired. Please reset your password.",
  "requiresPasswordReset": "true"
}
```

---

## 🗄️ Database Migration

### Run Migration
```bash
# Option 1: Command line
mysql -u root -p auth_db < admin-security-migration.sql

# Option 2: MySQL Workbench
# Open file and execute

# Option 3: MySQL CLI
mysql -u root -p
source admin-security-migration.sql;
```

### Verify Migration
```sql
DESCRIBE users;
-- Should show 12 new columns
```

---

## 🔧 Configuration

### Admin Approval Code
**File**: `application.properties`
```properties
admin.approval.code=ADMIN_SECRET_2024
```

**Change for Production**:
```properties
admin.approval.code=YOUR_SECURE_CODE_HERE
```

---

## 🧪 Test Cases

### Test 1: Valid Admin Registration
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin1",
    "password": "Admin@2024Test",
    "confirmPassword": "Admin@2024Test",
    "role": "ADMIN",
    "email": "admin1@test.com",
    "adminApprovalCode": "ADMIN_SECRET_2024"
  }'
```
**Expected**: ✅ 200 OK

### Test 2: Invalid Approval Code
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
**Expected**: ❌ 400 Bad Request

### Test 3: Weak Password
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin2",
    "password": "admin123",
    "confirmPassword": "admin123",
    "role": "ADMIN",
    "email": "admin2@test.com",
    "adminApprovalCode": "ADMIN_SECRET_2024"
  }'
```
**Expected**: ❌ 400 Bad Request

### Test 4: Account Lockout (5 Failed Attempts)
```bash
# Run 5 times with wrong password
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin1",
    "password": "WrongPassword"
  }'
```
**Expected**: 
- Attempts 1-4: ❌ 401 Unauthorized
- Attempt 5: ❌ 401 Unauthorized - Account locked

---

## 📊 Database Schema

### New Columns Added
```sql
failed_login_attempts INT DEFAULT 0
account_locked BOOLEAN DEFAULT FALSE
locked_until DATETIME NULL
last_login DATETIME NULL
last_password_change DATETIME NULL
password_expires_at DATETIME NULL
requires_password_change BOOLEAN DEFAULT FALSE
two_factor_enabled BOOLEAN DEFAULT FALSE
two_factor_secret VARCHAR(255) NULL
created_at DATETIME DEFAULT CURRENT_TIMESTAMP
created_by VARCHAR(255) NULL
is_active BOOLEAN DEFAULT TRUE
```

---

## 🎯 Implementation Checklist

- [ ] Run migration script
- [ ] Verify columns added: `DESCRIBE users;`
- [ ] Rebuild Auth Service: `mvn clean package`
- [ ] Restart Auth Service
- [ ] Test admin registration with approval code
- [ ] Test admin registration without approval code
- [ ] Test weak password rejection
- [ ] Test admin login
- [ ] Test account lockout
- [ ] Verify database changes
- [ ] All tests passing ✅

---

## 📚 Documentation Files

1. **ADMIN_SECURITY_IMPLEMENTATION.md** - Step-by-step guide
2. **ADMIN_SECURITY_GUIDE.md** - Comprehensive guide
3. **ADMIN_SECURITY_SUMMARY.md** - Quick summary
4. **admin-security-migration.sql** - Database migration script

---

## 🆘 Quick Troubleshooting

| Issue | Solution |
|-------|----------|
| "Column already exists" | Columns already added, continue |
| "Unknown column" error | Run migration script again |
| Admin registration doesn't require code | Rebuild: `mvn clean package` |
| Password validation not working | Verify RegisterRequest.java updated |
| Account lockout not working | Check database columns exist |

---

## ✅ Success Indicators

✅ Admin registration requires approval code  
✅ Admin registration requires strong password  
✅ Admin registration requires email  
✅ Admin login works with valid credentials  
✅ Account locks after 5 failed attempts  
✅ Database columns are present  
✅ Login logging works  

---

## 🚀 Next Steps

1. Follow **ADMIN_SECURITY_IMPLEMENTATION.md** step-by-step
2. Run all test cases
3. Verify database changes
4. Change approval code for production
5. Monitor admin login logs

---

**Status**: ✅ **Ready to Implement**

**Time to Complete**: ~15 minutes

**Admin Security is Now Available! 🔐**
