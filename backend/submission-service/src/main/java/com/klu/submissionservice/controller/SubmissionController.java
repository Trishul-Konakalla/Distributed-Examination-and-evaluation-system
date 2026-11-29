package com.klu.submissionservice.controller;

import com.klu.submissionservice.model.Submission;
import com.klu.submissionservice.service.SubmissionService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/submissions")
@Tag(name = "Submission API", description = "Full CRUD for student exam submissions")
public class SubmissionController {

    @Autowired
    private SubmissionService submissionService;

    @org.springframework.beans.factory.annotation.Value("${server.port}")
    private String serverPort;

    @Operation(summary = "Check load balanced instance port", description = "Returns the port of the instance that handled this request to demonstrate load balancing")
    @GetMapping("/instance-info")
    public ResponseEntity<String> getInstanceInfo() {
        return ResponseEntity.ok("Handled by Submission Service instance on port: " + serverPort);
    }

    @Operation(summary = "Get all submissions")
    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<Submission>> getAllSubmissions() {
        return ResponseEntity.ok(submissionService.getAllSubmissions());
    }

    @Operation(summary = "Get submission by ID")
    @GetMapping("/{id}")
    public ResponseEntity<Submission> getSubmissionById(
            @Parameter(description = "Submission ID") @PathVariable Long id) {
        return submissionService.getSubmissionById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @Operation(summary = "Get all submissions by a student")
    @GetMapping("/student/{username}")
    public ResponseEntity<List<Submission>> getSubmissionsByStudent(
            @Parameter(description = "Student username") @PathVariable String username) {
        return ResponseEntity.ok(submissionService.getSubmissionsByStudent(username));
    }

    @Operation(summary = "Get all submissions for an exam")
    @GetMapping("/exam/{examId}")
    public ResponseEntity<List<Submission>> getSubmissionsByExam(
            @Parameter(description = "Exam ID") @PathVariable Long examId) {
        return ResponseEntity.ok(submissionService.getSubmissionsByExam(examId));
    }

    @Operation(summary = "Submit exam answers (STUDENT only)",
               description = "Submit answers for an exam. answersJson format: {\"1\":\"A\",\"2\":\"B\",\"3\":\"C\"} where key=questionId, value=chosen option")
    @PostMapping
    public ResponseEntity<Submission> createSubmission(@Valid @RequestBody Submission submission) {
        return ResponseEntity.ok(submissionService.createSubmission(submission));
    }

    @Operation(summary = "Update a submission")
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Submission> updateSubmission(
            @Parameter(description = "Submission ID") @PathVariable Long id,
            @Valid @RequestBody Submission submission) {
        return submissionService.updateSubmission(id, submission)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @Operation(summary = "Delete a submission")
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<String> deleteSubmission(
            @Parameter(description = "Submission ID") @PathVariable Long id) {
        if (submissionService.deleteSubmission(id)) {
            return ResponseEntity.ok("Submission " + id + " deleted successfully.");
        }
        return ResponseEntity.notFound().build();
    }
}