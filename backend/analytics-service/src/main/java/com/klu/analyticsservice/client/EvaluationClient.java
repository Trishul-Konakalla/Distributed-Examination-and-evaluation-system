package com.klu.analyticsservice.client;

import com.klu.analyticsservice.dto.EvaluationDTO;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import java.util.List;

@FeignClient(name = "EVALUATION-SERVICE")
public interface EvaluationClient {

    @GetMapping("/api/evaluations")
    List<EvaluationDTO> getAllEvaluations();

    @GetMapping("/api/evaluations/student/{username}")
    List<EvaluationDTO> getByStudent(@PathVariable("username") String username);

    @GetMapping("/api/evaluations/exam/{examId}")
    List<EvaluationDTO> getByExam(@PathVariable("examId") Long examId);
}
