package com.tms.transportservice.repositories;

import com.tms.transportservice.entities.Truck;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TruckRepository extends JpaRepository<Truck, Long> {
}
