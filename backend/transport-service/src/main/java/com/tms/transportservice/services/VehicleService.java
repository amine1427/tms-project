package com.tms.transportservice.services;

import com.tms.transportservice.entities.Vehicle;
import com.tms.transportservice.repositories.VehicleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class VehicleService {

    private final VehicleRepository vehicleRepository;

    public List<Vehicle> getAllVehicles() {
        return vehicleRepository.findAll();
    }

    public Vehicle getVehicleById(Long id) {
        return vehicleRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Vehicle not found"));
    }

    public Vehicle createVehicle(Vehicle v) {
        return vehicleRepository.save(v);
    }

    public Vehicle updateVehicle(Long id, Vehicle newData) {
        Vehicle v = getVehicleById(id);
        v.setPlateNumber(newData.getPlateNumber());
        v.setType(newData.getType());
        return vehicleRepository.save(v);
    }

    public void deleteVehicle(Long id) {
        vehicleRepository.deleteById(id);
    }
}
