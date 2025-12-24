package com.tms.transportservice.config;

import com.tms.transportservice.entities.Driver;
import com.tms.transportservice.repositories.DriverRepository;
import jakarta.annotation.PostConstruct;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataLoader {

    private final DriverRepository driverRepository;

    @PostConstruct
    public void loadData() {
        if (driverRepository.count() == 0) {
            driverRepository.save(new Driver(null, "Amine", "0600000001", "ABC123"));
            driverRepository.save(new Driver(null, "Youssef", "0600000002", "XYZ456"));
            driverRepository.save(new Driver(null, "Sara", "0600000003", "LMN789"));
        }
    }
}
