package com.klu.submissionservice.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "submissions")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Submission {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotNull(message = "Exam ID is required")
    private Long examId;

    @NotBlank(message = "Student username is required")
    private String studentUsername;

    @NotBlank(message = "Answers JSON is required. Format: {\"questionId\":\"chosenOption\", ...}")
    @Column(columnDefinition = "TEXT")
    private String answersJson; // e.g., {"1":"A","2":"B","3":"C"}

    private LocalDateTime submittedAt;

    @PrePersist
    public void onCreate() {
        this.submittedAt = LocalDateTime.now();
    }
}