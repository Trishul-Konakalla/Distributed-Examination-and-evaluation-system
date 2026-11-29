# Unit Testing Guide for EduAssess Global

## Overview
This guide covers unit testing in Spring Tool Suite (STS) for the microservices project.

---

## 1. Running Tests in STS

### Method 1: Run Single Test Class
1. Open test file in editor
2. Right-click → **Run As** → **JUnit Test**
3. Results appear in JUnit view

### Method 2: Run All Tests in Package
1. Right-click package in Project Explorer
2. Select **Run As** → **JUnit Test**
3. All tests in package execute

### Method 3: Run All Tests in Project
1. Right-click project → **Run As** → **Maven Test**
2. Executes all tests in `src/test/java`

### Method 4: Run from Terminal
```bash
cd backend/auth-service
mvn test
```

### Method 5: Run Specific Test Method
1. Open test class
2. Right-click test method name
3. **Run As** → **JUnit Test**

---

## 2. Test Structure

### Directory Layout
```
src/
├── main/java/com/klu/authservice/
│   ├── controller/AuthController.java
│   ├── service/AuthService.java
│   ├── model/User.java
│   └── repository/UserRepository.java
└── test/java/com/klu/authservice/
    ├── controller/AuthControllerTest.java
    ├── service/AuthServiceTest.java
    ├── model/UserTest.java
    └── repository/UserRepositoryTest.java
```

### Test Naming Convention
- Test class: `{ClassName}Test.java`
- Test method: `test{MethodName}{Scenario}`
- Example: `testLoginSuccess()`, `testLoginAccountLocked()`

---

## 3. Key Testing Annotations

### @ExtendWith(MockitoExtension.class)
Enables Mockito annotations in test class
```java
@ExtendWith(MockitoExtension.class)
class AuthServiceTest {
    // Test code
}
```

### @Mock
Creates mock object for dependency
```java
@Mock
private UserRepository userRepository;
```

### @InjectMocks
Injects mocks into class under test
```java
@InjectMocks
private AuthService authService;
```

### @BeforeEach
Runs before each test method (setup)
```java
@BeforeEach
void setUp() {
    // Initialize test data
}
```

### @Test
Marks method as test case
```java
@Test
void testLoginSuccess() {
    // Test code
}
```

---

## 4. Mockito Basics

### Creating Mocks
```java
@Mock
private UserRepository userRepository;
```

### Stubbing (Mocking Behavior)
```java
// When userRepository.findByUsername("testuser") is called,
// return Optional.of(testUser)
when(userRepository.findByUsername("testuser"))
    .thenReturn(Optional.of(testUser));
```

### Verifying Interactions
```java
// Verify save() was called exactly once
verify(userRepository, times(1)).save(any(User.class));

// Verify save() was never called
verify(userRepository, never()).save(any(User.class));
```

### Argument Matchers
```java
any()              // Any argument
any(User.class)    // Any User object
eq("value")        // Exact value
contains("text")   // String contains
```

---

## 5. JUnit 5 Assertions

### Basic Assertions
```java
assertEquals(expected, actual);           // Check equality
assertTrue(condition);                    // Check true
assertFalse(condition);                   // Check false
assertNull(object);                       // Check null
assertNotNull(object);                    // Check not null
```

### Collection Assertions
```java
assertContains(collection, element);
assertTrue(list.contains("item"));
```

### Exception Assertions
```java
assertThrows(IllegalArgumentException.class, () -> {
    authService.login(null);
});
```

---

## 6. Example: AuthServiceTest

The test file covers:

### Registration Tests
- ✅ `testRegisterStudentSuccess()` - Valid student registration
- ✅ `testRegisterPasswordMismatch()` - Password validation
- ✅ `testRegisterUsernameTaken()` - Duplicate username check
- ✅ `testRegisterAdminWithoutApprovalCode()` - Admin security
- ✅ `testRegisterAdminWithValidApprovalCode()` - Valid admin registration

### Login Tests
- ✅ `testLoginSuccess()` - Valid login
- ✅ `testLoginInvalidPassword()` - Wrong password
- ✅ `testLoginAccountLocked()` - Account lockout
- ✅ `testLoginPasswordExpired()` - Password expiry
- ✅ `testLoginAccountLockAfterMaxAttempts()` - Failed attempts

### Token Tests
- ✅ `testRefreshAccessTokenSuccess()` - Token refresh
- ✅ `testLogoutSuccess()` - Logout

---

## 7. Test Execution Flow

### AAA Pattern (Arrange-Act-Assert)

```java
@Test
void testLoginSuccess() {
    // ARRANGE: Set up test data and mocks
    when(userRepository.findByUsername("testuser"))
        .thenReturn(Optional.of(testUser));
    when(passwordEncoder.matches("Password@123", "encodedPassword"))
        .thenReturn(true);
    when(jwtService.generateToken("testuser", "STUDENT"))
        .thenReturn("jwtToken");

    // ACT: Execute the method being tested
    Map<String, String> response = authService.login(loginRequest);

    // ASSERT: Verify the results
    assertEquals("Login successful!", response.get("message"));
    assertEquals("jwtToken", response.get("token"));
    verify(userRepository, times(1)).save(any(User.class));
}
```

---

## 8. Running Tests from STS UI

### JUnit View
1. **Window** → **Show View** → **Other**
2. Search for **JUnit**
3. Select **JUnit** → **OK**
4. JUnit panel appears at bottom

### Test Results
- **Green bar** = All tests passed ✅
- **Red bar** = Some tests failed ❌
- **Yellow bar** = Some tests skipped ⏭️

### Debugging Tests
1. Set breakpoint in test method
2. Right-click test → **Debug As** → **JUnit Test**
3. Debugger stops at breakpoint
4. Step through code with F6 (Step Over) or F5 (Step Into)

---

## 9. Coverage Analysis

### Enable Code Coverage
1. Right-click test class
2. **Coverage As** → **JUnit Test**
3. Coverage view shows % of code tested

### View Coverage Report
- Green = Covered code
- Red = Uncovered code
- Yellow = Partially covered

---

## 10. Best Practices

### ✅ DO
- Test one thing per test method
- Use descriptive test names
- Mock external dependencies
- Use @BeforeEach for common setup
- Test both success and failure cases
- Verify method calls with verify()
- Use meaningful assertions

### ❌ DON'T
- Test multiple scenarios in one test
- Use vague test names like `test1()`, `test2()`
- Create real database connections in tests
- Leave hardcoded test data
- Test implementation details
- Ignore test failures
- Write tests after code (write tests first!)

---

## 11. Creating Tests for Other Services

### ExamService Test Template
```java
@ExtendWith(MockitoExtension.class)
class ExamServiceTest {
    
    @Mock
    private ExamRepository examRepository;
    
    @InjectMocks
    private ExamService examService;
    
    @BeforeEach
    void setUp() {
        // Initialize test data
    }
    
    @Test
    void testCreateExamSuccess() {
        // Arrange
        // Act
        // Assert
    }
}
```

### SubmissionService Test Template
```java
@ExtendWith(MockitoExtension.class)
class SubmissionServiceTest {
    
    @Mock
    private SubmissionRepository submissionRepository;
    
    @InjectMocks
    private SubmissionService submissionService;
    
    @Test
    void testSubmitAnswersSuccess() {
        // Test code
    }
}
```

---

## 12. Troubleshooting

### Tests Not Running
- Check `@Test` annotation is present
- Verify test class ends with `Test`
- Ensure JUnit 5 is in pom.xml

### Mock Not Working
- Verify `@Mock` annotation
- Check `@ExtendWith(MockitoExtension.class)`
- Ensure `when()` is called before test

### Import Errors
- Add `import org.junit.jupiter.api.*;`
- Add `import org.mockito.*;`
- Add `import static org.mockito.Mockito.*;`

### Database Connection Errors
- Don't use real database in unit tests
- Mock repository instead
- Use `@DataJpaTest` for integration tests only

---

## 13. Running All Tests in Project

### From Terminal
```bash
cd backend
mvn test
```

### From STS
1. Right-click `backend` folder
2. **Run As** → **Maven Test**
3. All services' tests execute

### View Test Report
```bash
# After running tests
cd backend/auth-service
cat target/surefire-reports/TEST-*.xml
```

---

## 14. Continuous Integration

### Maven Surefire Plugin (Already Configured)
Tests run automatically during:
```bash
mvn clean install
mvn verify
```

### Skip Tests
```bash
mvn clean install -DskipTests
```

---

## Summary

| Task | Steps |
|------|-------|
| Run single test | Right-click test → Run As → JUnit Test |
| Run all tests | Right-click project → Run As → Maven Test |
| Debug test | Right-click test → Debug As → JUnit Test |
| View coverage | Right-click test → Coverage As → JUnit Test |
| Create mock | Use `@Mock` annotation |
| Stub behavior | Use `when().thenReturn()` |
| Verify calls | Use `verify()` method |

---

## Next Steps

1. ✅ Review AuthServiceTest.java
2. Create tests for ExamService
3. Create tests for SubmissionService
4. Create tests for EvaluationService
5. Aim for 80%+ code coverage
6. Run full test suite before deployment

