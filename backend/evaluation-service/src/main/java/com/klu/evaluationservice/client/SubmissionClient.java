package com.klu.evaluationservice.client;

import com.klu.evaluationservice.dto.SubmissionDTO;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

/**
 * Feign Client for inter-service communication.
 * The evaluation-service calls the submission-service via Eureka to fetch submission details.
 * "SUBMISSION-SERVICE" matches the spring.application.name of the submission service.
 */
@FeignClient(name = "SUBMISSION-SERVICE")
public interface SubmissionClient {

    @GetMapping("/api/submissions/{id}")
    SubmissionDTO getSubmissionById(@PathVariable("id") Long id);
}
