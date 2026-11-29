package com.klu.examservice.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "exam_sessions")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ExamSession {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long examId;
    private String studentUsername;

    // STARTED, SUBMITTED, EXPIRED
    private String status;

    private LocalDateTime startedAt;
    private LocalDateTime expiresAt;
    private LocalDateTime submittedAt;

    @PrePersist
    public void onCreate() {
        this.startedAt = LocalDateTime.now();
        this.status = "STARTED";
    }
}
