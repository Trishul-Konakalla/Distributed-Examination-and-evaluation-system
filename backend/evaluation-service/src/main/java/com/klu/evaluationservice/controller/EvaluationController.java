package com.klu.evaluationservice.controller;

import com.klu.evaluationservice.dto.AutoEvaluateRequest;
import com.klu.evaluationservice.model.Evaluation;
import com.klu.evaluationservice.service.EvaluationService;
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
@RequestMapping("/api/evaluations")
@Tag(name = "Evaluation API", description = "Full CRUD for evaluations + Auto-Evaluate via inter-service call")
public class EvaluationController {

    @Autowired
    private EvaluationService evaluationService;

    // ════════════════════════════════════════════════
    //  READ ENDPOINTS
    // ════════════════════════════════════════════════

    @Operation(summary = "Get all evaluations")
    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<Evaluation>> getAllEvaluations() {
        return ResponseEntity.ok(evaluationService.getAllEvaluations());
    }

    @Operation(summary = "Get evaluation by ID")
    @GetMapping("/{id}")
    public ResponseEntity<Evaluation> getEvaluationById(
            @Parameter(description = "Evaluation ID") @PathVariable Long id) {
        return evaluationService.getEvaluationById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @Operation(summary = "Get evaluation by submission ID")
    @GetMapping("/submission/{submissionId}")
    public ResponseEntity<Evaluation> getBySubmissionId(
            @Parameter(description = "Submission ID") @PathVariable Long submissionId) {
        return evaluationService.getBySubmissionId(submissionId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @Operation(summary = "Get all evaluations for a student")
    @GetMapping("/student/{username}")
    public ResponseEntity<List<Evaluation>> getByStudent(
            @Parameter(description = "Student username") @PathVariable String username) {
        return ResponseEntity.ok(evaluationService.getByStudent(username));
    }

    @Operation(summary = "Get all evaluations for an exam")
    @GetMapping("/exam/{examId}")
    public ResponseEntity<List<Evaluation>> getByExam(
            @Parameter(description = "Exam ID") @PathVariable Long examId) {
        return ResponseEntity.ok(evaluationService.getByExam(examId));
    }

    // ════════════════════════════════════════════════
    //  CREATE / UPDATE / DELETE
    // ════════════════════════════════════════════════

    @Operation(summary = "Create a manual evaluation (ADMIN only)")
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Evaluation> createEvaluation(@Valid @RequestBody Evaluation evaluation) {
        return ResponseEntity.status(HttpStatus.CREATED).body(evaluationService.createManualEvaluation(evaluation));
    }

    @Operation(summary = "Update an evaluation")
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Evaluation> updateEvaluation(
            @Parameter(description = "Evaluation ID") @PathVariable Long id,
            @RequestBody Evaluation evaluation) {
        return evaluationService.updateEvaluation(id, evaluation)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @Operation(summary = "Delete an evaluation")
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<String> deleteEvaluation(
            @Parameter(description = "Evaluation ID") @PathVariable Long id) {
        if (evaluationService.deleteEvaluation(id)) {
            return ResponseEntity.ok("Evaluation " + id + " deleted.");
        }
        return ResponseEntity.notFound().build();
    }

    // ════════════════════════════════════════════════
    //  AUTO-EVALUATE (Inter-Service via Feign)
    // ════════════════════════════════════════════════

    @Operation(
        summary = "⭐ AUTO-EVALUATE a submission (Inter-Service Call)",
        description = """
            Automatically evaluates a student submission by:
            1. Calling submission-service via Feign to fetch the submission
            2. Parsing the student's answersJson
            3. Comparing against the provided correctAnswers
            4. Calculating score and PASSED/FAILED status
            
            Example request body:
            {
              "submissionId": 1,
              "correctAnswers": {"1": "A", "2": "C", "3": "B"},
              "totalMarks": 3,
              "passingMarks": 2
            }
            """
    )
    @PostMapping("/auto-evaluate")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> autoEvaluate(@RequestBody AutoEvaluateRequest request) {
        try {
            Evaluation result = evaluationService.autoEvaluate(
                    request.getSubmissionId(),
                    request.getCorrectAnswers(),
                    request.getTotalMarks(),
                    request.getPassingMarks()
            );
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Auto-evaluation failed: " + e.getMessage());
        }
    }
}