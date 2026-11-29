package com.klu.analyticsservice.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import java.util.List;

@Data
@AllArgsConstructor
public class StudentDashboardDTO {
    private String studentUsername;
    private long totalExamsTaken;
    private long totalPassed;
    private long totalFailed;
    private double averageScore;
    private List<EvaluationDTO> recentResults;
}
