package com.klu.authservice.controller;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.klu.authservice.dto.LoginRequest;
import com.klu.authservice.dto.RegisterRequest;
import com.klu.authservice.service.AuthService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import java.util.HashMap;
import java.util.Map;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@ExtendWith(MockitoExtension.class)
class AuthControllerTest {

    private MockMvc mockMvc;

    @Mock
    private AuthService authService;

    @InjectMocks
    private AuthController authController;

    private ObjectMapper objectMapper;
    private RegisterRequest registerRequest;
    private LoginRequest loginRequest;

    @BeforeEach
    void setUp() {
        mockMvc = MockMvcBuilders.standaloneSetup(authController).build();
        objectMapper = new ObjectMapper();

        registerRequest = new RegisterRequest();
        registerRequest.setUsername("testuser");
        registerRequest.setPassword("Password@123");
        registerRequest.setConfirmPassword("Password@123");
        registerRequest.setRole("STUDENT");

        loginRequest = new LoginRequest();
        loginRequest.setUsername("testuser");
        loginRequest.setPassword("Password@123");
    }

    @Test
    void testRegisterSuccess() throws Exception {
        Map<String, String> response = new HashMap<>();
        response.put("message", "User registered successfully!");
        response.put("username", "testuser");
        response.put("role", "STUDENT");

        when(authService.register(any(RegisterRequest.class))).thenReturn(response);

        mockMvc.perform(post("/api/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(registerRequest)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.message").value("User registered successfully!"))
                .andExpect(jsonPath("$.username").value("testuser"));
    }

    @Test
    void testLoginSuccess() throws Exception {
        Map<String, String> response = new HashMap<>();
        response.put("message", "Login successful! Use the token in Authorization header as: Bearer <token>");
        response.put("token", "jwtToken");
        response.put("refreshToken", "refreshToken");
        response.put("username", "testuser");
        response.put("role", "STUDENT");

        when(authService.login(any(LoginRequest.class))).thenReturn(response);

        mockMvc.perform(post("/api/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(loginRequest)))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.token").value("jwtToken"))
                .andExpect(jsonPath("$.refreshToken").value("refreshToken"))
                .andExpect(jsonPath("$.username").value("testuser"));
    }

    @Test
    void testRegisterPasswordMismatch() throws Exception {
        registerRequest.setConfirmPassword("DifferentPassword@123");
        Map<String, String> response = new HashMap<>();
        response.put("error", "Passwords do not match.");

        when(authService.register(any(RegisterRequest.class))).thenReturn(response);

        mockMvc.perform(post("/api/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(registerRequest)))
                .andExpect(jsonPath("$.error").value("Passwords do not match."));
    }

    @Test
    void testLoginInvalidCredentials() throws Exception {
        Map<String, String> response = new HashMap<>();
        response.put("error", "Invalid username or password.");

        when(authService.login(any(LoginRequest.class))).thenReturn(response);

        mockMvc.perform(post("/api/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(loginRequest)))
                .andExpect(jsonPath("$.error").value("Invalid username or password."));
    }

    @Test
    void testLoginAccountLocked() throws Exception {
        Map<String, String> response = new HashMap<>();
        response.put("error", "Account is locked. Try again later.");

        when(authService.login(any(LoginRequest.class))).thenReturn(response);

        mockMvc.perform(post("/api/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(loginRequest)))
                .andExpect(jsonPath("$.error").value("Account is locked. Try again later."));
    }

    @Test
    void testRegisterAdminWithoutApprovalCode() throws Exception {
        registerRequest.setRole("ADMIN");
        registerRequest.setEmail("admin@test.com");
        registerRequest.setAdminApprovalCode(null);

        Map<String, String> response = new HashMap<>();
        response.put("error", "Invalid admin approval code. Admin registration denied.");

        when(authService.register(any(RegisterRequest.class))).thenReturn(response);

        mockMvc.perform(post("/api/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(objectMapper.writeValueAsString(registerRequest)))
                .andExpect(jsonPath("$.error").value("Invalid admin approval code. Admin registration denied."));
    }
}
