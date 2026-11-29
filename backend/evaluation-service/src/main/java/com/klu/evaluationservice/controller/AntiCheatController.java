package com.klu.evaluationservice.controller;

import com.klu.evaluationservice.service.AntiCheatService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/anti-cheat")
@Tag(name = "Anti-Cheat API", description = "Monitor and report exam violations")
public class AntiCheatController {

    @Autowired
    private AntiCheatService antiCheatService;

    @PostMapping("/report-violation")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Report a cheating violation (ADMIN only)")
    public ResponseEntity<Map<String, String>> reportViolation(
            @RequestParam Long sessionId,
            @RequestParam String username,
            @RequestParam String violationType,
            @RequestParam String details) {
        
        antiCheatService.recordViolation(sessionId, username, violationType, details);
        
        boolean isFlagged = antiCheatService.isStudentFlagged(username);
        
        return ResponseEntity.ok(Map.of(
            "message", "Violation recorded",
            "flagged", String.valueOf(isFlagged)
        ));
    }

    @GetMapping("/violations/{sessionId}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Get violations for a session (ADMIN only)")
    public ResponseEntity<?> getViolationsBySession(@PathVariable Long sessionId) {
        return ResponseEntity.ok(antiCheatService.getViolationsBySession(sessionId));
    }

    @GetMapping("/violations/student/{username}")
    @PreAuthorize("hasRole('ADMIN') or #username == authentication.principal.username")
    @Operation(summary = "Get violations for a student")
    public ResponseEntity<?> getViolationsByStudent(@PathVariable String username) {
        return ResponseEntity.ok(antiCheatService.getViolationsByStudent(username));
    }

    @GetMapping("/is-flagged/{username}")
    @PreAuthorize("hasRole('ADMIN') or #username == authentication.principal.username")
    @Operation(summary = "Check if student is flagged for cheating")
    public ResponseEntity<Map<String, Boolean>> isStudentFlagged(@PathVariable String username) {
        return ResponseEntity.ok(Map.of("flagged", antiCheatService.isStudentFlagged(username)));
    }
}
