package com.tms.transportservice.services;

import com.tms.transportservice.dto.MissionRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

@Service
@RequiredArgsConstructor
public class FleetServiceClient {

    private final WebClient.Builder webClientBuilder;

    public String sendMissionToFleet(MissionRequest request) {

        return webClientBuilder.build()
                .post()
                .uri("http://fleet-service/api/missions")
                .bodyValue(request)
                .retrieve()
                .bodyToMono(String.class)
                .block();
    }
}
