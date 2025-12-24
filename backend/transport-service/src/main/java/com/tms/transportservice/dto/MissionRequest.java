package com.tms.transportservice.dto;

import lombok.Data;

@Data
public class MissionRequest {
    private String description;
    private Long driverId;
    private Long vehicleId;
}
