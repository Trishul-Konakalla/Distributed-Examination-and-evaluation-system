package com.klu.evaluationservice.dto;

import lombok.*;

import java.time.LocalDateTime;

/**
 * DTO matching the Submission model from submission-service.
 * Used to deserialize the response from the Feign client call.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class SubmissionDTO {
    private Long id;
    private Long examId;
    private String studentUsername;
    private String answersJson; // e.g., {"1":"A","2":"B","3":"C"}
    private LocalDateTime submittedAt;
}
