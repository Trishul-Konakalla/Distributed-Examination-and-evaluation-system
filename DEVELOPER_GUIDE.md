# Developer Quick Reference Guide

## 🔐 Adding Authorization to New Endpoints

### 1. Admin-Only Endpoint
```java
@PostMapping("/admin-action")
@PreAuthorize("hasRole('ADMIN')")
public ResponseEntity<?> adminAction(@RequestBody Request req) {
    // Only ADMIN role can access
    return ResponseEntity.ok(service.doAction(req));
}
```

### 2. User-Scoped Endpoint
```java
@GetMapping("/user/{username}")
@PreAuthorize("hasRole('ADMIN') or #username == authentication.principal.username")
public ResponseEntity<?> getUserData(@PathVariable String username) {
    // ADMIN can access any user, STUDENT can only access own data
    return ResponseEntity.ok(service.getUserData(username));
}
```

### 3. Public Endpoint (No Auth)
```java
@GetMapping("/public")
public ResponseEntity<?> publicData() {
    // No authorization required
    return ResponseEntity.ok(service.getPublicData());
}
```

## 📝 Common Authorization Patterns

### Pattern 1: Admin Only
```java
@PreAuthorize("hasRole('ADMIN')")
```

### Pattern 2: Admin or Self
```java
@PreAuthorize("hasRole('ADMIN') or #username == authentication.principal.username")
```

### Pattern 3: Admin or Self (with ID)
```java
@PreAuthorize("hasRole('ADMIN') or @userService.isOwner(#id, authentication.principal.username)")
```

### Pattern 4: Multiple Roles
```java
@PreAuthorize("hasRole('ADMIN') or hasRole('TEACHER')")
```

## 🛠️ Setting Up Security in a New Service

### Step 1: Add SecurityConfig
```java
package com.klu.newservice.config;

import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;

@Configuration
@EnableMethodSecurity(prePostEnabled = true)
public class SecurityConfig {
}
```

### Step 2: Add @PreAuthorize to Controllers
```java
@RestController
@RequestMapping("/api/resource")
public class ResourceController {
    
    @GetMapping
    public ResponseEntity<?> getAll() {
        // Public endpoint
    }
    
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> create(@RequestBody Request req) {
        // Admin only
    }
}
```

## 🔑 Getting User Information in Controllers

### Get Current Username
```java
@GetMapping("/current-user")
public ResponseEntity<?> getCurrentUser(Authentication auth) {
    String username = auth.getName();
    return ResponseEntity.ok(username);
}
```

### Get Current Role
```java
@GetMapping("/current-role")
public ResponseEntity<?> getCurrentRole(Authentication auth) {
    String role = auth.getAuthorities().stream()
        .map(a -> a.getAuthority())
        .findFirst()
        .orElse("UNKNOWN");
    return ResponseEntity.ok(role);
}
```

### Get from Request Headers (Set by API Gateway)
```java
@GetMapping("/user-info")
public ResponseEntity<?> getUserInfo(
    @RequestHeader("X-Username") String username,
    @RequestHeader("X-Role") String role) {
    return ResponseEntity.ok(Map.of("username", username, "role", role));
}
```

## 🧪 Testing Authorization

### Test with cURL
```bash
# Get token
TOKEN=$(curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"alice","password":"pass123"}' \
  | jq -r '.token')

# Test admin endpoint as STUDENT (should fail)
curl -X POST http://localhost:8080/api/exams \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"Test","subject":"Math","durationMinutes":60,"totalMarks":100}'

# Response: 403 Forbidden
```

### Test with Postman
1. Get token from `/api/auth/login`
2. Set Authorization header: `Bearer <token>`
3. Try admin endpoint
4. Verify 403 response

## 📊 Frontend Error Handling

### Handle 403 Forbidden
```javascript
try {
  await api.post('/api/exams', examData);
} catch (err) {
  if (err.response?.status === 403) {
    showToast('You do not have permission to perform this action', 'error');
  }
}
```

### Handle 401 Unauthorized
```javascript
// Automatically handled by API interceptor
// User is redirected to login page
```

## 🔄 Token Refresh Flow

### Frontend Automatic Refresh
```javascript
// In api.js interceptor
if (err.response?.status === 401) {
  const refreshToken = localStorage.getItem('refreshToken');
  if (refreshToken) {
    const res = await axios.post('/api/auth/refresh', { refreshToken });
    localStorage.setItem('token', res.data.token);
    // Retry original request
    return axios(err.config);
  }
}
```

## 📋 Checklist for New Endpoints

- [ ] Add `@PreAuthorize` annotation if restricted
- [ ] Add Swagger `@Operation` annotation
- [ ] Add input validation with `@Valid`
- [ ] Return appropriate HTTP status code (201 for POST, 200 for GET, etc.)
- [ ] Handle exceptions and return meaningful error messages
- [ ] Test with both ADMIN and STUDENT roles
- [ ] Test with invalid/expired tokens
- [ ] Document in API docs

## 🚨 Common Mistakes to Avoid

### ❌ Mistake 1: Forgetting @EnableMethodSecurity
```java
// WRONG - @PreAuthorize won't work
@SpringBootApplication
public class MyServiceApplication { }

// CORRECT
@SpringBootApplication
@EnableMethodSecurity(prePostEnabled = true)
public class MyServiceApplication { }
```

### ❌ Mistake 2: Wrong Role Name
```java
// WRONG - Role names are case-sensitive
@PreAuthorize("hasRole('admin')")  // Won't work

// CORRECT
@PreAuthorize("hasRole('ADMIN')")  // Works
```

### ❌ Mistake 3: Forgetting to Pass Token
```javascript
// WRONG - No token in header
const res = await axios.get('/api/protected');

// CORRECT - Token automatically added by interceptor
const res = await axios.get('/api/protected');
// Interceptor adds: Authorization: Bearer <token>
```

### ❌ Mistake 4: Hardcoding Usernames
```java
// WRONG - Hardcoded username
@PreAuthorize("#username == 'alice'")

// CORRECT - Use authentication principal
@PreAuthorize("#username == authentication.principal.username")
```

## 📚 Resources

- [Spring Security Documentation](https://spring.io/projects/spring-security)
- [JWT Best Practices](https://tools.ietf.org/html/rfc8725)
- [OWASP Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)
- [Spring Cloud Gateway](https://spring.io/projects/spring-cloud-gateway)

## 🆘 Troubleshooting

### Issue: @PreAuthorize not working
**Solution**: Ensure `@EnableMethodSecurity(prePostEnabled = true)` is present

### Issue: 403 Forbidden on valid admin token
**Solution**: Check that role in token is exactly "ADMIN" (case-sensitive)

### Issue: Token not being sent to backend
**Solution**: Verify API interceptor is adding Authorization header

### Issue: User can access other user's data
**Solution**: Add proper authorization check: `#username == authentication.principal.username`

---

**Last Updated**: 2024
**Version**: 1.0
