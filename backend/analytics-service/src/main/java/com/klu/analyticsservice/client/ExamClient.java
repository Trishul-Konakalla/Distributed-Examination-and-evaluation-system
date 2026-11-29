package com.klu.analyticsservice.client;

import com.klu.analyticsservice.dto.ExamDTO;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import java.util.List;

@FeignClient(name = "EXAM-SERVICE")
public interface ExamClient {

    @GetMapping("/api/exams")
    List<ExamDTO> getAllExams();

    @GetMapping("/api/exams/{id}")
    ExamDTO getExamById(@PathVariable("id") Long id);
}
