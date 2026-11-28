package com.primehaven.gateway.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.core.Ordered;
import org.springframework.core.annotation.Order;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.reactive.EnableWebFluxSecurity;
import org.springframework.security.config.web.server.ServerHttpSecurity;
import org.springframework.security.web.server.SecurityWebFilterChain;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.reactive.CorsConfigurationSource;
import org.springframework.web.cors.reactive.CorsWebFilter;
import org.springframework.web.cors.reactive.UrlBasedCorsConfigurationSource;

import java.util.List;

/**
 * Reactive Spring Security and CORS configuration for the PrimeHaven API Gateway.
 *
 * <p>Handles cross-origin resource sharing (CORS) centrally before requests reach
 * authentication filters or downstream microservices. Permitting OPTIONS preflight
 * requests at highest precedence ensures browsers receive valid 200/204 preflight
 * responses with required Access-Control-* headers instead of 401/403 errors.
 */
@Configuration
@EnableWebFluxSecurity
public class SecurityConfig {

    @org.springframework.beans.factory.annotation.Value("${cors.allowed-origins:http://localhost:5173,http://localhost:5174,http://127.0.0.1:5173,http://127.0.0.1:5174}")
    private String allowedOrigins;

    private static final List<String> ALLOWED_METHODS = List.of(
            "GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS", "HEAD"
    );

    private static final List<String> ALLOWED_HEADERS = List.of(
            "Authorization",
            "Content-Type",
            "Accept",
            "Origin",
            "X-Requested-With",
            "Access-Control-Request-Method",
            "Access-Control-Request-Headers"
    );

    private static final List<String> EXPOSED_HEADERS = List.of(
            "Authorization",
            "X-Handled-By-Instance",
            "X-Handled-By-Port"
    );

    /**
     * Centralized reactive CORS configuration source.
     */
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        List<String> origins = java.util.Arrays.stream(allowedOrigins.split(","))
                .map(String::trim)
                .filter(s -> !s.isEmpty())
                .toList();
        config.setAllowedOriginPatterns(origins);
        config.setAllowedMethods(ALLOWED_METHODS);
        config.setAllowedHeaders(ALLOWED_HEADERS);
        config.setExposedHeaders(EXPOSED_HEADERS);
        config.setAllowCredentials(true);
        config.setMaxAge(3600L);

        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }

    /**
     * High-precedence WebFilter to intercept CORS preflight OPTIONS requests
     * before Spring Security or custom Gateway filters execute.
     */
    @Bean
    @Order(Ordered.HIGHEST_PRECEDENCE)
    public CorsWebFilter corsWebFilter() {
        return new CorsWebFilter(corsConfigurationSource());
    }

    /**
     * Defines the reactive security filter chain.
     */
    @Bean
    public SecurityWebFilterChain springSecurityFilterChain(ServerHttpSecurity http) {
        http
            // Enable CORS within Spring Security using the centralized configuration
            .cors(cors -> cors.configurationSource(corsConfigurationSource()))

            // Disable CSRF for stateless JWT REST API
            .csrf(ServerHttpSecurity.CsrfSpec::disable)

            // Disable HTTP Basic & form login (not applicable to API Gateway)
            .httpBasic(ServerHttpSecurity.HttpBasicSpec::disable)
            .formLogin(ServerHttpSecurity.FormLoginSpec::disable)

            // Authorization rules
            .authorizeExchange(exchanges -> exchanges
                // 1. Always permit OPTIONS preflight requests to bypass security checks
                .pathMatchers(HttpMethod.OPTIONS, "/**").permitAll()

                // 2. Public authentication endpoints
                .pathMatchers("/api/auth/**").permitAll()

                // 3. Actuator health/info endpoints
                .pathMatchers("/actuator/**").permitAll()

                // 4. Gateway health endpoint
                .pathMatchers("/api/gateway/health").permitAll()

                // 5. Property browsing (GET)
                .pathMatchers(HttpMethod.GET, "/api/properties/**").permitAll()

                // 6. Dedicated load-test verification endpoints
                .pathMatchers(HttpMethod.GET,
                    "/api/properties/load-test",
                    "/api/auth/load-test",
                    "/api/visits/load-test",
                    "/api/inquiries/load-test"
                ).permitAll()

                // 7. All other requests are permitted at this layer so the custom
                //    JwtAuthenticationFilter can enforce JWT presence and return
                //    structured 401 JSON instead of generic 403 HTML.
                .anyExchange().permitAll()
            );

        return http.build();
    }
}

