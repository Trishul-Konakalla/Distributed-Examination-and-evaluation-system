package com.klu.examservice.controller;

import com.klu.examservice.model.QuestionBank;
import com.klu.examservice.service.QuestionBankService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/question-bank")
@Tag(name = "Question Bank API", description = "Manage reusable question pools by subject, topic, and difficulty")
public class QuestionBankController {

    @Autowired
    private QuestionBankService questionBankService;

    @Operation(summary = "Get all questions in the bank")
    @GetMapping
    public ResponseEntity<List<QuestionBank>> getAll() {
        return ResponseEntity.ok(questionBankService.getAll());
    }

    @Operation(summary = "Get question by ID")
    @GetMapping("/{id}")
    public ResponseEntity<QuestionBank> getById(@PathVariable Long id) {
        return questionBankService.getById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @Operation(summary = "Get questions by subject")
    @GetMapping("/subject/{subject}")
    public ResponseEntity<List<QuestionBank>> getBySubject(@PathVariable String subject) {
        return ResponseEntity.ok(questionBankService.getBySubject(subject));
    }

    @Operation(summary = "Get questions by subject and difficulty (EASY/MEDIUM/HARD)")
    @GetMapping("/subject/{subject}/difficulty/{difficulty}")
    public ResponseEntity<List<QuestionBank>> getBySubjectAndDifficulty(
            @PathVariable String subject, @PathVariable String difficulty) {
        return ResponseEntity.ok(questionBankService.getBySubjectAndDifficulty(subject, difficulty));
    }

    @Operation(summary = "Get questions by topic")
    @GetMapping("/topic/{topic}")
    public ResponseEntity<List<QuestionBank>> getByTopic(@PathVariable String topic) {
        return ResponseEntity.ok(questionBankService.getByTopic(topic));
    }

    @Operation(summary = "Add a question to the bank (ADMIN only)")
    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<QuestionBank> create(@Valid @RequestBody QuestionBank question) {
        return ResponseEntity.status(HttpStatus.CREATED).body(questionBankService.create(question));
    }

    @Operation(summary = "Update a question in the bank (ADMIN only)")
    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<QuestionBank> update(@PathVariable Long id,
                                                @Valid @RequestBody QuestionBank question) {
        return questionBankService.update(id, question)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @Operation(summary = "Delete a question from the bank (ADMIN only)")
    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<String> delete(@PathVariable Long id) {
        if (questionBankService.delete(id)) {
            return ResponseEntity.ok("Question " + id + " deleted from bank.");
        }
        return ResponseEntity.notFound().build();
    }
}
