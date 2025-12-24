package com.tms.transportservice.clients;

import com.tms.transportservice.dto.MissionRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;
import org.springframework.web.reactive.function.client.WebClient;

@Component
@RequiredArgsConstructor
public class FleetClient {

    private final WebClient.Builder webClientBuilder;

    private static final String BASE_URL = "http://fleet-service";

    public Object getAllMissions() {
        return webClientBuilder.build()
                .get()
                .uri(BASE_URL + "/api/missions")
                .retrieve()
                .bodyToMono(Object.class)
                .block();
    }

    public Object sendMissionToFleet(MissionRequest mission) {
        return webClientBuilder.build()
                .post()
                .uri(BASE_URL + "/api/missions")
                .header("Content-Type", "application/json")   // ⬅⬅⬅ OBLIGATOIRE !
                .bodyValue(mission)
                .retrieve()
                .bodyToMono(Object.class)
                .block();
    }
}
