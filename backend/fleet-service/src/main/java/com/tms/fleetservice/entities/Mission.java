package com.tms.fleetservice.entities;

import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Mission {

    private Long id;
    private String description;
    private Long driverId;
    private Long vehicleId;
    private MissionStatus status;
}
