package com.klu.analyticsservice.controller;

import com.klu.analyticsservice.dto.ExamAnalyticsDTO;
import com.klu.analyticsservice.dto.StudentDashboardDTO;
import com.klu.analyticsservice.service.AnalyticsService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

import java.util.Map;

@RestController
@RequestMapping("/api/analytics")
@Tag(name = "Analytics API", description = "Platform analytics, student dashboard, and exam statistics")
public class AnalyticsController {

    @Autowired
    private AnalyticsService analyticsService;

    @Value("${server.port}")
    private String serverPort;

    @Operation(summary = "Instance info for load balancing demo")
    @GetMapping("/instance-info")
    public ResponseEntity<String> instanceInfo() {
        return ResponseEntity.ok("Handled by Analytics Service on port: " + serverPort);
    }

    @Operation(summary = "Student Dashboard",
               description = "Returns aggregated results, pass/fail counts, and recent evaluations for a student")
    @GetMapping("/dashboard/{username}")
    @PreAuthorize("hasRole('ADMIN') or #username == authentication.principal.username")
    public ResponseEntity<StudentDashboardDTO> studentDashboard(@PathVariable String username) {
        return ResponseEntity.ok(analyticsService.getStudentDashboard(username));
    }

    @Operation(summary = "Exam Analytics",
               description = "Returns pass rate, average score, highest/lowest scores for a specific exam")
    @GetMapping("/exam/{examId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ExamAnalyticsDTO> examAnalytics(@PathVariable Long examId) {
        return ResponseEntity.ok(analyticsService.getExamAnalytics(examId));
    }

    @Operation(summary = "Platform Summary",
               description = "Returns overall platform statistics: total exams, submissions, pass rate, unique students")
    @GetMapping("/summary")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Map<String, Object>> platformSummary() {
        return ResponseEntity.ok(analyticsService.getPlatformSummary());
    }
}
