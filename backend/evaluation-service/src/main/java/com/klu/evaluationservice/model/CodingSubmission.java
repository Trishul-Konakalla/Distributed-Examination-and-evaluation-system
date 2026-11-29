package com.klu.evaluationservice.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "coding_submissions")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class CodingSubmission {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String studentUsername;
    private Long examId;

    // JAVA, PYTHON, JAVASCRIPT
    private String language;

    @Column(columnDefinition = "TEXT")
    private String code;

    // PENDING, PASSED, FAILED, ERROR
    private String status;

    @Column(columnDefinition = "TEXT")
    private String output;

    @Column(columnDefinition = "TEXT")
    private String feedback;

    private Integer testsPassed;
    private Integer totalTests;

    private LocalDateTime submittedAt;

    @PrePersist
    public void onCreate() {
        this.submittedAt = LocalDateTime.now();
        this.status = "PENDING";
    }
}
