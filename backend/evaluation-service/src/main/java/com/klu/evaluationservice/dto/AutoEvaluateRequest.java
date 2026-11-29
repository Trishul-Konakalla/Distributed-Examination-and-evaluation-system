package com.klu.evaluationservice.dto;

import lombok.*;
import java.util.Map;

/**
 * Request body for the auto-evaluate endpoint.
 * The caller provides the correct answers and pass threshold.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class AutoEvaluateRequest {
    private Long submissionId;
    // Map of questionId -> correct answer (e.g., {"1":"A","2":"C","3":"B"})
    private Map<String, String> correctAnswers;
    private int totalMarks;
    private int passingMarks;
}
