package com.klu.authservice.controller;

import java.time.LocalDateTime;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.klu.authservice.service.AuditLogService;

@RestController
@RequestMapping("/api/audit")
public class AuditLogController {

    @Autowired
    private AuditLogService auditLogService;

    @PostMapping("/log")
    public ResponseEntity<String> logActivity(
            @RequestParam String username,
            @RequestParam String action,
            @RequestParam String details,
            @RequestParam String ipAddress) {

        auditLogService.logActivity(username, action, details, ipAddress);
        return ResponseEntity.ok("Activity logged");
    }

    @GetMapping("/user/{username}")
    public ResponseEntity<?> getUserActivity(@PathVariable String username) {
        return ResponseEntity.ok(auditLogService.getActivityByUser(username));
    }

    @GetMapping("/recent")
    public ResponseEntity<?> getRecentActivity(@RequestParam(defaultValue = "50") int limit) {
        return ResponseEntity.ok(auditLogService.getRecentActivity(limit));
    }

    @GetMapping("/range")
    public ResponseEntity<?> getActivityByDateRange(
            @RequestParam String startDate,
            @RequestParam String endDate) {
        LocalDateTime start = LocalDateTime.parse(startDate);
        LocalDateTime end = LocalDateTime.parse(endDate);
        return ResponseEntity.ok(auditLogService.getActivityByDateRange(start, end));
    }
}
