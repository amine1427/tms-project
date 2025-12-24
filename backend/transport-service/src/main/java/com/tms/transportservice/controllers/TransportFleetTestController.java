package com.tms.transportservice.controllers;

import com.tms.transportservice.clients.FleetClient;
import com.tms.transportservice.dto.MissionRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/transport/test")
@RequiredArgsConstructor
public class TransportFleetTestController {

    private final FleetClient fleetClient;

    // ===== GET : tester la récupération des missions depuis fleet-service =====
    @GetMapping("/missions")
    public Object getAllFleetMissions() {
        return fleetClient.getAllMissions();
    }

    // ===== POST : tester l’envoi d'une mission vers fleet-service =====
    @PostMapping("/missions")
    public Object createMission(@RequestBody MissionRequest request) {
        return fleetClient.sendMissionToFleet(request);
    }
}
