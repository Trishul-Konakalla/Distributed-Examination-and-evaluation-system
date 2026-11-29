package com.klu.authservice.service;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.klu.authservice.dto.LoginRequest;
import com.klu.authservice.dto.RegisterRequest;
import com.klu.authservice.model.RefreshToken;
import com.klu.authservice.model.User;
import com.klu.authservice.repository.UserRepository;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private JwtService jwtService;

    @Autowired
    private RefreshTokenService refreshTokenService;

    @Value("${admin.approval.code:ADMIN_SECRET_2024}")
    private String adminApprovalCode;

    private static final int MAX_LOGIN_ATTEMPTS = 5;
    private static final long ACCOUNT_LOCK_DURATION_MINUTES = 30;
    private static final long PASSWORD_EXPIRY_DAYS = 90;

    /**
     * Registers a new user with enhanced security for admins.
     * Admins require: approval code, email, strong password
     */
    public Map<String, String> register(RegisterRequest request) {
        Map<String, String> response = new HashMap<>();

        // Validate passwords match
        if (!request.getPassword().equals(request.getConfirmPassword())) {
            response.put("error", "Passwords do not match.");
            return response;
        }

        // Check if username already exists
        if (userRepository.existsByUsername(request.getUsername())) {
            response.put("error", "Username '" + request.getUsername() + "' is already taken.");
            return response;
        }

        // Extra security for ADMIN registration
        if ("ADMIN".equalsIgnoreCase(request.getRole())) {
            // Verify admin approval code
            if (request.getAdminApprovalCode() == null || !request.getAdminApprovalCode().equals(adminApprovalCode)) {
                response.put("error", "Invalid admin approval code. Admin registration denied.");
                return response;
            }

            // Verify email is provided
            if (request.getEmail() == null || request.getEmail().isEmpty()) {
                response.put("error", "Email is required for admin registration.");
                return response;
            }

            // Log admin registration attempt
            System.out.println("[SECURITY] Admin registration attempt: " + request.getUsername() + " from email: " + request.getEmail());
        }

        // Create user
        User user = new User();
        user.setUsername(request.getUsername());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(request.getRole() != null ? request.getRole().toUpperCase() : "STUDENT");
        user.setCreatedAt(LocalDateTime.now());
        user.setLastPasswordChange(LocalDateTime.now());
        user.setPasswordExpiresAt(LocalDateTime.now().plusDays(PASSWORD_EXPIRY_DAYS));
        user.setFailedLoginAttempts(0);
        user.setAccountLocked(false);
        user.setIsActive(true);

        // For admins, require password change on first login
        if ("ADMIN".equalsIgnoreCase(user.getRole())) {
            user.setRequiresPasswordChange(true);
        }

        userRepository.save(user);

        response.put("message", "User registered successfully!");
        response.put("username", user.getUsername());
        response.put("role", user.getRole());
        if ("ADMIN".equalsIgnoreCase(user.getRole())) {
            response.put("warning", "Admin account created. You must change your password on first login.");
        }
        return response;
    }

    /**
     * Authenticates user with enhanced security:
     * - Account lockout after failed attempts
     * - Password expiry check
     * - Admin login logging
     */
    public Map<String, String> login(LoginRequest request) {
        Map<String, String> response = new HashMap<>();

        User user = userRepository.findByUsername(request.getUsername()).orElse(null);

        // User not found or password mismatch
        if (user == null || !passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            // Track failed login attempts
            if (user != null) {
                user.setFailedLoginAttempts(user.getFailedLoginAttempts() + 1);

                // Lock account after max attempts
                if (user.getFailedLoginAttempts() >= MAX_LOGIN_ATTEMPTS) {
                    user.setAccountLocked(true);
                    user.setLockedUntil(LocalDateTime.now().plusMinutes(ACCOUNT_LOCK_DURATION_MINUTES));
                    userRepository.save(user);
                    response.put("error", "Account locked due to too many failed login attempts. Try again in 30 minutes.");
                    return response;
                }
                userRepository.save(user);
            }
            response.put("error", "Invalid username or password.");
            return response;
        }

        // Check if account is locked
        if (user.getAccountLocked() != null && user.getAccountLocked()) {
            if (user.getLockedUntil() != null && LocalDateTime.now().isBefore(user.getLockedUntil())) {
                response.put("error", "Account is locked. Try again later.");
                return response;
            } else {
                // Unlock account if lock duration expired
                user.setAccountLocked(false);
                user.setLockedUntil(null);
                user.setFailedLoginAttempts(0);
            }
        }

        // Check if account is active
        if (user.getIsActive() == null || !user.getIsActive()) {
            response.put("error", "Account is inactive. Contact administrator.");
            return response;
        }

        // Check password expiry
        if (user.getPasswordExpiresAt() != null && LocalDateTime.now().isAfter(user.getPasswordExpiresAt())) {
            response.put("error", "Password has expired. Please reset your password.");
            response.put("requiresPasswordReset", "true");
            return response;
        }

        // Check if password change is required (for new admins)
        if (user.getRequiresPasswordChange() != null && user.getRequiresPasswordChange()) {
            response.put("warning", "You must change your password on first login.");
            response.put("requiresPasswordChange", "true");
        }

        // Reset failed login attempts on successful login
        user.setFailedLoginAttempts(0);
        user.setLastLogin(LocalDateTime.now());

        // Log admin login
        if ("ADMIN".equalsIgnoreCase(user.getRole())) {
            System.out.println("[SECURITY] Admin login: " + user.getUsername() + " at " + LocalDateTime.now());
        }

        userRepository.save(user);

        // Generate tokens
        String token = jwtService.generateToken(user.getUsername(), user.getRole());
        RefreshToken refreshToken = refreshTokenService.createRefreshToken(user.getUsername());

        response.put("token", token);
        response.put("refreshToken", refreshToken.getToken());
        response.put("username", user.getUsername());
        response.put("role", user.getRole());
        response.put("message", "Login successful! Use the token in Authorization header as: Bearer <token>");
        return response;
    }

    public Map<String, String> refreshAccessToken(String refreshToken) {
        Map<String, String> response = new HashMap<>();
        RefreshToken rt = refreshTokenService.validateRefreshToken(refreshToken);
        User user = userRepository.findByUsername(rt.getUsername()).orElseThrow();
        String newToken = jwtService.generateToken(user.getUsername(), user.getRole());
        response.put("token", newToken);
        response.put("username", user.getUsername());
        response.put("role", user.getRole());
        return response;
    }

    public Map<String, String> logout(String refreshToken) {
        refreshTokenService.revokeToken(refreshToken);
        return Map.of("message", "Logged out successfully. Refresh token revoked.");
    }
}
