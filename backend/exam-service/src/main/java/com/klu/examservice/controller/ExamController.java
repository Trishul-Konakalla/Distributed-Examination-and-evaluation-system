package com.klu.examservice.controller;

import com.klu.examservice.model.Exam;
import com.klu.examservice.model.Question;
import com.klu.examservice.service.ExamService;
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
@RequestMapping("/api/exams")
@Tag(name = "Exam API", description = "Full CRUD for Exams and their Questions")
public class ExamController {

    @Autowired
    private ExamService examService;

    @org.springframework.beans.factory.annotation.Value("${server.port}")
    private String serverPort;

    @Operation(summary = "Check load balanced instance port", description = "Returns the port of the instance that handled this request to demonstrate load balancing")
    @GetMapping("/instance-info")
    public ResponseEntity<String> getInstanceInfo() {
        return ResponseEntity.ok("Handled by Exam Service instance on port: " + serverPort);
    }

    // ════════════════════════════════════════════════
    //  EXAM ENDPOINTS
    // ════════════════════════════════════════════════

    @Operation(summary = "Get all exams")
    @GetMapping
    public ResponseEntity<List<Exam>> getAllExams() {
        return ResponseEntity.ok(examService.getAllExams());
    }

    @Operation(summary = "Get exam by ID")
    @GetMapping("/{id}")
    public ResponseEntity<Exam> getExamById(
            @Parameter(description = "Exam ID") @PathVariable Long id) {
        return examService.getExamById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @Operation(summary = "Create a new exam (ADMIN only)",
               description = "Creates exam. Token with role=ADMIN required via Authorization header.")
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Exam> createExam(@Valid @RequestBody Exam exam) {
        return ResponseEntity.status(HttpStatus.CREATED).body(examService.createExam(exam));
    }

    @Operation(summary = "Update an existing exam (ADMIN only)")
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Exam> updateExam(
            @Parameter(description = "Exam ID") @PathVariable Long id,
            @Valid @RequestBody Exam exam) {
        return examService.updateExam(id, exam)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @Operation(summary = "Delete an exam and all its questions (ADMIN only)")
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<String> deleteExam(
            @Parameter(description = "Exam ID") @PathVariable Long id) {
        if (examService.deleteExam(id)) {
            return ResponseEntity.ok("Exam with ID " + id + " and all its questions deleted successfully.");
        }
        return ResponseEntity.notFound().build();
    }

    // ════════════════════════════════════════════════
    //  QUESTION ENDPOINTS
    // ════════════════════════════════════════════════

    @Operation(summary = "Get all questions for an exam")
    @GetMapping("/{examId}/questions")
    public ResponseEntity<List<Question>> getQuestions(
            @Parameter(description = "Exam ID") @PathVariable Long examId) {
        return ResponseEntity.ok(examService.getQuestionsByExam(examId));
    }

    @Operation(summary = "Get a specific question by ID")
    @GetMapping("/questions/{questionId}")
    public ResponseEntity<Question> getQuestionById(
            @Parameter(description = "Question ID") @PathVariable Long questionId) {
        return examService.getQuestionById(questionId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @Operation(summary = "Add a question to an exam (ADMIN only)",
               description = "Adds an MCQ question to an existing exam. correctAnswer must be A, B, C, or D.")
    @PostMapping("/{examId}/questions")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Question> addQuestion(
            @Parameter(description = "Exam ID") @PathVariable Long examId,
            @Valid @RequestBody Question question) {
        question.setExamId(examId);
        return ResponseEntity.status(HttpStatus.CREATED).body(examService.addQuestion(question));
    }

    @Operation(summary = "Update a question (ADMIN only)")
    @PutMapping("/questions/{questionId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Question> updateQuestion(
            @Parameter(description = "Question ID") @PathVariable Long questionId,
            @Valid @RequestBody Question question) {
        return examService.updateQuestion(questionId, question)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @Operation(summary = "Delete a question (ADMIN only)")
    @DeleteMapping("/questions/{questionId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<String> deleteQuestion(
            @Parameter(description = "Question ID") @PathVariable Long questionId) {
        if (examService.deleteQuestion(questionId)) {
            return ResponseEntity.ok("Question " + questionId + " deleted.");
        }
        return ResponseEntity.notFound().build();
    }
}