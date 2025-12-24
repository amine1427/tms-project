package com.tms.transportservice.controllers;

import com.tms.transportservice.entities.Driver;
import com.tms.transportservice.repositories.DriverRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/drivers")
@RequiredArgsConstructor
public class DriverController {

    private final DriverRepository driverRepository;

    // ✅ GET all drivers
    @GetMapping
    public List<Driver> getAllDrivers() {
        return driverRepository.findAll();
    }

    // ✅ GET driver by id
    @GetMapping("/{id}")
    public Driver getDriverById(@PathVariable Long id) {
        return driverRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Driver not found"));
    }

    // ✅ CREATE driver
    @PostMapping
    public Driver createDriver(@RequestBody Driver driver) {
        driver.setId(null); // sécurité
        return driverRepository.save(driver);
    }

    // ✅ UPDATE driver
    @PutMapping("/{id}")
    public Driver updateDriver(
            @PathVariable Long id,
            @RequestBody Driver updatedDriver
    ) {
        Driver driver = driverRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Driver not found"));

        driver.setName(updatedDriver.getName());
        driver.setPhone(updatedDriver.getPhone());
        driver.setLicenseNumber(updatedDriver.getLicenseNumber());

        return driverRepository.save(driver);
    }

    // ✅ DELETE driver
    @DeleteMapping("/{id}")
    public void deleteDriver(@PathVariable Long id) {
        driverRepository.deleteById(id);
    }
}
