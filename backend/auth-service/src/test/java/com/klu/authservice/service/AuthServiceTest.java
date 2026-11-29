package com.klu.authservice.service;

import com.klu.authservice.dto.LoginRequest;
import com.klu.authservice.dto.RegisterRequest;
import com.klu.authservice.model.RefreshToken;
import com.klu.authservice.model.User;
import com.klu.authservice.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.mockito.junit.jupiter.MockitoSettings;
import org.mockito.quality.Strictness;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.util.ReflectionTestUtils;

import java.time.LocalDateTime;
import java.util.Map;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
@MockitoSettings(strictness = Strictness.LENIENT)
class AuthServiceTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private JwtService jwtService;

    @Mock
    private RefreshTokenService refreshTokenService;

    @InjectMocks
    private AuthService authService;

    private RegisterRequest registerRequest;
    private LoginRequest loginRequest;
    private User testUser;

    @BeforeEach
    void setUp() {
        ReflectionTestUtils.setField(authService, "adminApprovalCode", "ADMIN_SECRET_2024");

        registerRequest = new RegisterRequest();
        registerRequest.setUsername("testuser");
        registerRequest.setPassword("Password@123");
        registerRequest.setConfirmPassword("Password@123");
        registerRequest.setRole("STUDENT");

        loginRequest = new LoginRequest();
        loginRequest.setUsername("testuser");
        loginRequest.setPassword("Password@123");

        testUser = new User();
        testUser.setId(1L);
        testUser.setUsername("testuser");
        testUser.setPassword("encodedPassword");
        testUser.setRole("STUDENT");
        testUser.setFailedLoginAttempts(0);
        testUser.setAccountLocked(false);
        testUser.setIsActive(true);
        testUser.setPasswordExpiresAt(LocalDateTime.now().plusDays(90));
    }

    @Test
    void testRegisterStudentSuccess() {
        when(userRepository.existsByUsername("testuser")).thenReturn(false);
        when(passwordEncoder.encode("Password@123")).thenReturn("encodedPassword");
        when(userRepository.save(any(User.class))).thenReturn(testUser);

        Map<String, String> response = authService.register(registerRequest);

        assertEquals("User registered successfully!", response.get("message"));
        assertEquals("testuser", response.get("username"));
        assertEquals("STUDENT", response.get("role"));
        verify(userRepository, times(1)).save(any(User.class));
    }

    @Test
    void testRegisterPasswordMismatch() {
        registerRequest.setConfirmPassword("DifferentPassword@123");

        Map<String, String> response = authService.register(registerRequest);

        assertEquals("Passwords do not match.", response.get("error"));
        verify(userRepository, never()).save(any(User.class));
    }

    @Test
    void testRegisterUsernameTaken() {
        when(userRepository.existsByUsername("testuser")).thenReturn(true);

        Map<String, String> response = authService.register(registerRequest);

        assertTrue(response.get("error").contains("already taken"));
        verify(userRepository, never()).save(any(User.class));
    }

    @Test
    void testRegisterAdminWithoutApprovalCode() {
        registerRequest.setRole("ADMIN");
        registerRequest.setEmail("admin@test.com");
        registerRequest.setAdminApprovalCode(null);
        when(userRepository.existsByUsername("testuser")).thenReturn(false);

        Map<String, String> response = authService.register(registerRequest);

        assertEquals("Invalid admin approval code. Admin registration denied.", response.get("error"));
        verify(userRepository, never()).save(any(User.class));
    }

    @Test
    void testRegisterAdminWithValidApprovalCode() {
        registerRequest.setRole("ADMIN");
        registerRequest.setEmail("admin@test.com");
        registerRequest.setAdminApprovalCode("ADMIN_SECRET_2024");
        when(userRepository.existsByUsername("testuser")).thenReturn(false);
        when(passwordEncoder.encode("Password@123")).thenReturn("encodedPassword");
        when(userRepository.save(any(User.class))).thenReturn(testUser);

        Map<String, String> response = authService.register(registerRequest);

        assertEquals("User registered successfully!", response.get("message"));
        assertTrue(response.get("warning").contains("must change your password"));
        verify(userRepository, times(1)).save(any(User.class));
    }

    @Test
    void testLoginSuccess() {
        when(userRepository.findByUsername("testuser")).thenReturn(Optional.of(testUser));
        when(passwordEncoder.matches("Password@123", "encodedPassword")).thenReturn(true);
        when(jwtService.generateToken("testuser", "STUDENT")).thenReturn("jwtToken");
        RefreshToken refreshToken = new RefreshToken();
        refreshToken.setToken("refreshToken");
        when(refreshTokenService.createRefreshToken("testuser")).thenReturn(refreshToken);

        Map<String, String> response = authService.login(loginRequest);

        assertEquals("Login successful! Use the token in Authorization header as: Bearer <token>", response.get("message"));
        assertEquals("jwtToken", response.get("token"));
        assertEquals("refreshToken", response.get("refreshToken"));
        verify(userRepository, times(1)).save(any(User.class));
    }

    @Test
    void testLoginInvalidPassword() {
        when(userRepository.findByUsername("testuser")).thenReturn(Optional.of(testUser));
        when(passwordEncoder.matches(any(), any())).thenReturn(false);

        Map<String, String> response = authService.login(loginRequest);

        assertEquals("Invalid username or password.", response.get("error"));
        verify(userRepository, times(1)).save(any(User.class));
    }

    @Test
    void testLoginAccountLocked() {
        testUser.setAccountLocked(true);
        testUser.setLockedUntil(LocalDateTime.now().plusMinutes(30));
        when(userRepository.findByUsername("testuser")).thenReturn(Optional.of(testUser));
        when(passwordEncoder.matches("Password@123", "encodedPassword")).thenReturn(true);

        Map<String, String> response = authService.login(loginRequest);

        assertEquals("Account is locked. Try again later.", response.get("error"));
    }

    @Test
    void testLoginPasswordExpired() {
        testUser.setPasswordExpiresAt(LocalDateTime.now().minusDays(1));
        when(userRepository.findByUsername("testuser")).thenReturn(Optional.of(testUser));
        when(passwordEncoder.matches("Password@123", "encodedPassword")).thenReturn(true);

        Map<String, String> response = authService.login(loginRequest);

        assertEquals("Password has expired. Please reset your password.", response.get("error"));
        assertEquals("true", response.get("requiresPasswordReset"));
    }

    @Test
    void testLoginAccountLockAfterMaxAttempts() {
        testUser.setFailedLoginAttempts(4);
        when(userRepository.findByUsername("testuser")).thenReturn(Optional.of(testUser));
        when(passwordEncoder.matches(any(), any())).thenReturn(false);

        Map<String, String> response = authService.login(loginRequest);

        assertEquals("Account locked due to too many failed login attempts. Try again in 30 minutes.", response.get("error"));
        verify(userRepository, times(1)).save(any(User.class));
    }

    @Test
    void testRefreshAccessTokenSuccess() {
        RefreshToken refreshToken = new RefreshToken();
        refreshToken.setUsername("testuser");
        when(refreshTokenService.validateRefreshToken("refreshToken")).thenReturn(refreshToken);
        when(userRepository.findByUsername("testuser")).thenReturn(Optional.of(testUser));
        when(jwtService.generateToken("testuser", "STUDENT")).thenReturn("newJwtToken");

        Map<String, String> response = authService.refreshAccessToken("refreshToken");

        assertEquals("newJwtToken", response.get("token"));
        assertEquals("testuser", response.get("username"));
    }

    @Test
    void testLogoutSuccess() {
        doNothing().when(refreshTokenService).revokeToken("refreshToken");

        Map<String, String> response = authService.logout("refreshToken");

        assertEquals("Logged out successfully. Refresh token revoked.", response.get("message"));
        verify(refreshTokenService, times(1)).revokeToken("refreshToken");
    }
}
