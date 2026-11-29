package com.klu.analyticsservice.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class ExamAnalyticsDTO {
    private Long examId;
    private String examTitle;
    private long totalSubmissions;
    private long passed;
    private long failed;
    private double averageScore;
    private double passRate;
    private int highestScore;
    private int lowestScore;
}
