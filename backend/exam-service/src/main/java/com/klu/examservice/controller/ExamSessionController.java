package com.klu.examservice.controller;

import com.klu.examservice.model.ExamSession;
import com.klu.examservice.service.ExamSessionService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/sessions")
@Tag(name = "Exam Session API", description = "Real-time timed exam session management")
public class ExamSessionController {

    @Autowired
    private ExamSessionService sessionService;

    @Operation(summary = "Start an exam session",
               description = "Starts a timed session for a student. ExpiresAt = now + exam duration. Idempotent — returns existing active session if already started.")
    @PostMapping("/start")
    public ResponseEntity<?> startSession(@RequestParam Long examId,
                                          @RequestHeader("X-Username") String username) {
        try {
            return ResponseEntity.ok(sessionService.startSession(examId, username));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @Operation(summary = "Get session status",
               description = "Returns current session status. Auto-marks as EXPIRED if time has passed.")
    @GetMapping("/{sessionId}")
    public ResponseEntity<?> getStatus(@PathVariable Long sessionId) {
        try {
            return ResponseEntity.ok(sessionService.getSessionStatus(sessionId));
        } catch (Exception e) {
            return ResponseEntity.notFound().build();
        }
    }

    @Operation(summary = "Submit exam session",
               description = "Marks session as SUBMITTED. Fails if session is EXPIRED.")
    @PostMapping("/{sessionId}/submit")
    public ResponseEntity<?> submitSession(@PathVariable Long sessionId) {
        try {
            return ResponseEntity.ok(sessionService.submitSession(sessionId));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @Operation(summary = "Get all sessions for a student")
    @GetMapping("/student/{username}")
    @PreAuthorize("hasRole('ADMIN') or #username == authentication.principal.username")
    public ResponseEntity<List<ExamSession>> getByStudent(@PathVariable String username) {
        return ResponseEntity.ok(sessionService.getSessionsByStudent(username));
    }

    @Operation(summary = "Get all sessions for an exam (ADMIN)")
    @GetMapping("/exam/{examId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<ExamSession>> getByExam(@PathVariable Long examId) {
        return ResponseEntity.ok(sessionService.getSessionsByExam(examId));
    }
}
