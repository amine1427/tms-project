package com.tms.transportservice.services;

import com.tms.transportservice.entities.Driver;
import com.tms.transportservice.repositories.DriverRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DriverService {

    private final DriverRepository driverRepository;

    public List<Driver> getAllDrivers() {
        return driverRepository.findAll();
    }

    public Driver getDriverById(Long id) {
        return driverRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Driver not found"));
    }

    public Driver createDriver(Driver d) {
        return driverRepository.save(d);
    }

    public Driver updateDriver(Long id, Driver newData) {
        Driver d = getDriverById(id);
        d.setName(newData.getName());
        d.setLicenseNumber(newData.getLicenseNumber());
        return driverRepository.save(d);
    }

    public void deleteDriver(Long id) {
        driverRepository.deleteById(id);
    }
}
