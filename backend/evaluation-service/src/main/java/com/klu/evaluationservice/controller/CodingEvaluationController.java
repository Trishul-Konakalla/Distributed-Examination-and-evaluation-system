package com.klu.evaluationservice.controller;

import com.klu.evaluationservice.dto.CodingEvaluationRequest;
import com.klu.evaluationservice.model.CodingSubmission;
import com.klu.evaluationservice.service.CodingEvaluationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/coding")
@Tag(name = "Coding Evaluation API", description = "Submit and evaluate code against test cases")
public class CodingEvaluationController {

    @Autowired
    private CodingEvaluationService codingEvaluationService;

    @Operation(
        summary = "Submit and auto-evaluate code",
        description = """
            Submit code with test cases for automated evaluation.
            Supported languages: JAVA, PYTHON, JAVASCRIPT.
            
            Example:
            {
              "studentUsername": "alice",
              "examId": 1,
              "language": "PYTHON",
              "code": "def add(a, b): return a + b\\nprint(add(2, 3))",
              "testCases": [
                {"input": "2 3", "expectedOutput": "5"},
                {"input": "10 20", "expectedOutput": "30"}
              ]
            }
            """
    )
    @PostMapping("/evaluate")
    public ResponseEntity<?> evaluate(@RequestBody CodingEvaluationRequest request) {
        try {
            return ResponseEntity.status(HttpStatus.CREATED).body(codingEvaluationService.evaluate(request));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body("Evaluation failed: " + e.getMessage());
        }
    }

    @Operation(summary = "Get coding submissions by student")
    @GetMapping("/student/{username}")
    @PreAuthorize("hasRole('ADMIN') or #username == authentication.principal.username")
    public ResponseEntity<List<CodingSubmission>> getByStudent(@PathVariable String username) {
        return ResponseEntity.ok(codingEvaluationService.getByStudent(username));
    }

    @Operation(summary = "Get coding submissions by exam")
    @GetMapping("/exam/{examId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<CodingSubmission>> getByExam(@PathVariable Long examId) {
        return ResponseEntity.ok(codingEvaluationService.getByExam(examId));
    }

    @Operation(summary = "Get coding submission by ID")
    @GetMapping("/{id}")
    public ResponseEntity<CodingSubmission> getById(@PathVariable Long id) {
        return codingEvaluationService.getById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
