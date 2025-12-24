package com.tms.transportservice.controllers;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/config")
public class ConfigController {

    // Valeur par défaut = 10 (anti-crash si le Config Server ne répond pas)
    @Value("${tms.config.last-transports:10}")
    private int lastTransports;

    @GetMapping("/last")
    public int getLastTransports() {
        return lastTransports;
    }
}
