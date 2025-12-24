package com.tms.transportservice.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.reactive.function.client.WebClient;
import org.springframework.cloud.client.loadbalancer.LoadBalanced;


@Configuration
public class WebClientConfig {

    @Bean
    @LoadBalanced   // 🚀 CLÉ : active Eureka pour WebClient
    public WebClient.Builder webClientBuilder() {
        return WebClient.builder();
    }
}
