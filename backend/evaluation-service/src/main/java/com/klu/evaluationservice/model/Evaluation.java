package com.klu.evaluationservice.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "evaluations")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Evaluation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull(message = "Submission ID is required")
    private Long submissionId;

    private Long examId;

    private String studentUsername;

    private Integer scoreObtained;

    private Integer totalMarks;

    // PASSED, FAILED, PENDING
    private String status;

    @Column(columnDefinition = "TEXT")
    private String feedback;

    private LocalDateTime evaluatedAt;

    @PrePersist
    public void onCreate() {
        this.evaluatedAt = LocalDateTime.now();
    }
}