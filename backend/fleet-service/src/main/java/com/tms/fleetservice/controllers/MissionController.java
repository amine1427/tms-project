package com.tms.fleetservice.controllers;

import com.tms.fleetservice.dto.MissionRequest;
import com.tms.fleetservice.entities.Mission;
import com.tms.fleetservice.entities.MissionStatus;
import com.tms.fleetservice.services.MissionService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/missions")
@RequiredArgsConstructor
public class MissionController {

    private final MissionService missionService;

    // GET all missions
    @GetMapping({"", "/"})
    public List<Mission> getAll() {
        return missionService.getAllMissions();
    }

    // GET mission by ID
    @GetMapping("/{id}")
    public Mission getById(@PathVariable Long id) {
        return missionService.getMission(id);
    }

    // CREATE mission from MissionRequest DTO
    @PostMapping({"", "/"})
    public Mission create(@RequestBody MissionRequest request) {

        Mission mission = Mission.builder()
                .description(request.getDescription())
                .driverId(request.getDriverId())
                .vehicleId(request.getVehicleId())
                .status(MissionStatus.PENDING)
                .build();

        return missionService.createMission(mission);
    }

    // UPDATE mission
    @PutMapping("/{id}")
    public Mission update(@PathVariable Long id, @RequestBody MissionRequest request) {

        Mission updated = Mission.builder()
                .id(id)
                .description(request.getDescription())
                .driverId(request.getDriverId())
                .vehicleId(request.getVehicleId())
                .status(MissionStatus.PENDING)
                .build();

        return missionService.updateMission(id, updated);
    }

    // DELETE mission
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        missionService.deleteMission(id);
    }
}
