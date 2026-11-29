package com.klu.analyticsservice.dto;

import lombok.Data;

@Data
public class EvaluationDTO {
    private Long id;
    private Long submissionId;
    private Long examId;
    private String studentUsername;
    private Integer scoreObtained;
    private Integer totalMarks;
    private String status;
    private String feedback;
}
