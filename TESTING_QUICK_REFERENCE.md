# Unit Testing Quick Reference - STS

## Running Tests

| Action | Steps |
|--------|-------|
| **Run Single Test** | Right-click test file → Run As → JUnit Test |
| **Run Package Tests** | Right-click package → Run As → JUnit Test |
| **Run All Project Tests** | Right-click project → Run As → Maven Test |
| **Run from Terminal** | `mvn test` |
| **Run Specific Test** | Right-click test method → Run As → JUnit Test |
| **Debug Test** | Right-click test → Debug As → JUnit Test |
| **Code Coverage** | Right-click test → Coverage As → JUnit Test |

---

## Key Annotations

```java
@ExtendWith(MockitoExtension.class)    // Enable Mockito
@Mock                                   // Create mock object
@InjectMocks                            // Inject mocks into class
@BeforeEach                             // Setup before each test
@Test                                   // Mark as test method
@DisplayName("description")             // Custom test name
@Disabled                               // Skip test
```

---

## Mockito Cheat Sheet

```java
// Create Mock
@Mock
private UserRepository userRepository;

// Stub Behavior
when(userRepository.findByUsername("test"))
    .thenReturn(Optional.of(user));

// Verify Calls
verify(userRepository, times(1)).save(any(User.class));
verify(userRepository, never()).delete(any());

// Argument Matchers
any()                    // Any argument
any(User.class)          // Any User
eq("value")              // Exact value
contains("text")         // String contains
```

---

## JUnit 5 Assertions

```java
assertEquals(expected, actual);
assertTrue(condition);
assertFalse(condition);
assertNull(object);
assertNotNull(object);
assertThrows(Exception.class, () -> { /* code */ });
assertAll(() -> { /* assertions */ });
```

---

## Test Structure (AAA Pattern)

```java
@Test
void testMethodName() {
    // ARRANGE: Setup test data
    User user = new User();
    user.setUsername("test");
    
    // ACT: Execute method
    Map<String, String> result = authService.login(loginRequest);
    
    // ASSERT: Verify results
    assertEquals("success", result.get("message"));
    verify(repository, times(1)).save(any());
}
```

---

## Common Test Scenarios

### Service Layer
```java
@ExtendWith(MockitoExtension.class)
class AuthServiceTest {
    @Mock private UserRepository userRepository;
    @InjectMocks private AuthService authService;
    
    @Test
    void testLoginSuccess() { /* test */ }
}
```

### Controller Layer
```java
@SpringBootTest
@AutoConfigureMockMvc
class AuthControllerTest {
    @Autowired private MockMvc mockMvc;
    @MockBean private AuthService authService;
    
    @Test
    void testRegisterEndpoint() throws Exception {
        mockMvc.perform(post("/api/auth/register")
            .contentType(MediaType.APPLICATION_JSON)
            .content(json))
            .andExpect(status().isOk());
    }
}
```

---

## Maven Commands

```bash
mvn test                    # Run all tests
mvn test -Dtest=AuthServiceTest    # Run specific test class
mvn test -Dtest=AuthServiceTest#testLoginSuccess    # Run specific test
mvn clean test              # Clean and run tests
mvn verify                  # Run tests + integration tests
mvn test -DskipTests        # Skip tests during build
```

---

## STS Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| Ctrl+Shift+F10 | Run test |
| Ctrl+Shift+F9 | Debug test |
| Ctrl+F11 | Run last test |
| Ctrl+Shift+T | Open test for class |
| Alt+Shift+X, T | Run as JUnit Test |

---

## Test File Locations

```
auth-service/
├── src/main/java/com/klu/authservice/
│   ├── controller/AuthController.java
│   ├── service/AuthService.java
│   └── model/User.java
└── src/test/java/com/klu/authservice/
    ├── controller/AuthControllerTest.java
    ├── service/AuthServiceTest.java
    └── model/UserTest.java
```

---

## Verify Test Results

### Green Bar ✅
All tests passed

### Red Bar ❌
Some tests failed - click to see details

### Yellow Bar ⏭️
Some tests skipped

---

## Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| Tests not found | Ensure class ends with `Test` |
| Mock not working | Add `@ExtendWith(MockitoExtension.class)` |
| Import errors | Add `import org.junit.jupiter.api.*;` |
| Database errors | Mock repository instead of using real DB |
| Null pointer | Check `@InjectMocks` is used |

---

## Test Coverage Goals

- **Unit Tests**: 80%+ coverage
- **Critical paths**: 100% coverage
- **Controllers**: 70%+ coverage
- **Services**: 85%+ coverage

---

## Files Created

✅ `AuthServiceTest.java` - Service layer tests (14 test cases)
✅ `AuthControllerTest.java` - Controller layer tests (6 test cases)
✅ `UNIT_TESTING_GUIDE.md` - Comprehensive guide

---

## Next Steps

1. Review test files in STS
2. Run tests: Right-click → Run As → JUnit Test
3. Check JUnit view for results
4. Create tests for other services
5. Aim for 80%+ code coverage

