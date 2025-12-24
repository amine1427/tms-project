package com.tms.fleetservice.services;

import com.tms.fleetservice.entities.Mission;
import com.tms.fleetservice.entities.MissionStatus;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class MissionService {

    private final List<Mission> missions = new ArrayList<>();
    private Long counter = 1L;

    public List<Mission> getAllMissions() {
        return missions;
    }

    public Mission getMission(Long id) {
        return missions.stream()
                .filter(m -> m.getId().equals(id))
                .findFirst()
                .orElseThrow(() -> new RuntimeException("Mission Not Found"));
    }

    public Mission createMission(Mission mission) {

        // 🔥 Pas de validation driver / véhicule (PDF ne le demande pas)
        mission.setId(counter++);
        mission.setStatus(MissionStatus.PENDING);
        missions.add(mission);
        return mission;
    }

    public Mission updateMission(Long id, Mission mission) {
        Mission existing = getMission(id);

        existing.setDescription(mission.getDescription());
        existing.setDriverId(mission.getDriverId());
        existing.setVehicleId(mission.getVehicleId());
        existing.setStatus(mission.getStatus());

        return existing;
    }

    public void deleteMission(Long id) {
        missions.removeIf(m -> m.getId().equals(id));
    }
}
