package com.tms.transportservice.controllers;

import com.tms.transportservice.clients.FleetClient;
import com.tms.transportservice.dto.MissionRequest;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/transport/assign")
@RequiredArgsConstructor
public class AssignController {

    private final FleetClient fleetClient;

    @PostMapping
    public Object assignMission(@RequestBody MissionRequest missionRequest) {
        return fleetClient.sendMissionToFleet(missionRequest);
    }
}
