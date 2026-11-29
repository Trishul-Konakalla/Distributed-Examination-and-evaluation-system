package com.klu.analyticsservice.dto;

import lombok.Data;

@Data
public class ExamDTO {
    private Long id;
    private String title;
    private String subject;
    private Integer durationMinutes;
    private Integer totalMarks;
}
