package com.klu.authservice.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.klu.authservice.dto.LoginRequest;
import com.klu.authservice.dto.RefreshRequest;
import com.klu.authservice.dto.RegisterRequest;
import com.klu.authservice.service.AuthService;
import com.klu.authservice.service.JwtService;

import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/auth")
@Tag(name = "Authentication API", description = "Register, Login, and validate JWT tokens")
public class AuthController {

    @Autowired
    private AuthService authService;

    @Autowired
    private JwtService jwtService;

    @org.springframework.beans.factory.annotation.Value("${server.port}")
    private String serverPort;

    @Operation(summary = "Check load balanced instance port", description = "Returns the port of the instance that handled this request to demonstrate load balancing")
    @GetMapping("/instance-info")
    public ResponseEntity<String> getInstanceInfo() {
        return ResponseEntity.ok("Handled by Auth Service instance on port: " + serverPort);
    }

    // ─────────────────────────────────────────────
    //  Health Check
    // ─────────────────────────────────────────────
    @Operation(summary = "Health check", description = "Returns status of Auth Service")
    @GetMapping("/status")
    public String status() {
        return "Auth Service is running via Gateway!";
    }

    // ─────────────────────────────────────────────
    //  Register a new user
    //  POST /api/auth/register
    //  Body: { "username": "alice", "password": "pass123", "role": "STUDENT" }
    // ─────────────────────────────────────────────
    @Operation(summary = "Register a new user",
               description = "Creates a new user with BCrypt-encoded password. Role: STUDENT or ADMIN")
    @PostMapping("/register")
    public ResponseEntity<Map<String, String>> register(@Valid @RequestBody RegisterRequest request) {
        Map<String, String> response = authService.register(request);
        if (response.containsKey("error")) {
            return ResponseEntity.badRequest().body(response);
        }
        return ResponseEntity.ok(response);
    }

    // ─────────────────────────────────────────────
    //  Login and get JWT token
    //  POST /api/auth/login
    //  Body: { "username": "alice", "password": "pass123" }
    // ─────────────────────────────────────────────
    @Operation(summary = "Login and get JWT token",
               description = "Authenticates credentials and returns a signed JWT. Use this token in the Authorization header as: Bearer <token>")
    @PostMapping("/login")
    public ResponseEntity<Map<String, String>> login(@Valid @RequestBody LoginRequest request) {
        Map<String, String> response = authService.login(request);
        if (response.containsKey("error")) {
            return ResponseEntity.status(401).body(response);
        }
        return ResponseEntity.ok(response);
    }

    // ─────────────────────────────────────────────
    //  Validate a JWT token
    //  GET /api/auth/validate?token=<jwt>
    // ─────────────────────────────────────────────
    @Operation(summary = "Validate a JWT token",
               description = "Parses and validates the token. Returns username and role if valid.")
    @GetMapping("/validate")
    public ResponseEntity<Map<String, Object>> validateToken(@RequestParam String token) {
        jwtService.validateToken(token);
        Map<String, Object> response = new java.util.HashMap<>();
        response.put("valid", true);
        response.put("username", jwtService.extractUsername(token));
        response.put("role", jwtService.extractRole(token));
        return ResponseEntity.ok(response);
    }

    // ─────────────────────────────────────────────
    //  Refresh access token using refresh token
    //  POST /api/auth/refresh
    // ─────────────────────────────────────────────
    @Operation(summary = "Refresh access token",
               description = "Exchange a valid refresh token for a new JWT access token.")
    @PostMapping("/refresh")
    public ResponseEntity<Map<String, String>> refresh(@RequestBody RefreshRequest request) {
        try {
            return ResponseEntity.ok(authService.refreshAccessToken(request.getRefreshToken()));
        } catch (Exception e) {
            return ResponseEntity.status(401).body(Map.of("error", e.getMessage()));
        }
    }

    // ─────────────────────────────────────────────
    //  Logout — revoke refresh token
    //  POST /api/auth/logout
    // ─────────────────────────────────────────────
    @Operation(summary = "Logout",
               description = "Revokes the refresh token. The JWT access token will expire naturally.")
    @PostMapping("/logout")
    public ResponseEntity<Map<String, String>> logout(@RequestBody RefreshRequest request) {
        return ResponseEntity.ok(authService.logout(request.getRefreshToken()));
    }
}