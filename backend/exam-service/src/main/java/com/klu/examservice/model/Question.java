package com.klu.examservice.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

@Entity
@Table(name = "questions")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Question {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull(message = "Exam ID is required")
    private Long examId; // Foreign key to Exam

    @NotBlank(message = "Question text is required")
    @Column(columnDefinition = "TEXT")
    private String questionText;

    @NotBlank(message = "Option A is required")
    private String optionA;

    @NotBlank(message = "Option B is required")
    private String optionB;

    private String optionC;
    private String optionD;

    @NotBlank(message = "Correct answer is required (A, B, C, or D)")
    private String correctAnswer; // A, B, C, or D

    private Integer marks = 1; // Default: each question is worth 1 mark
}
