package com.klu.evaluationservice.dto;

import lombok.Data;
import java.util.List;

@Data
public class CodingEvaluationRequest {
    private String studentUsername;
    private Long examId;
    private String language;
    private String code;
    // Each test case: {"input": "...", "expectedOutput": "..."}
    private List<TestCase> testCases;

    @Data
    public static class TestCase {
        private String input;
        private String expectedOutput;
    }
}
