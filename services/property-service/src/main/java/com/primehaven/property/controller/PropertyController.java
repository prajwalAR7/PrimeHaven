package com.primehaven.property.controller;

import com.primehaven.property.dto.PropertyAvailabilityResponse;
import com.primehaven.property.dto.PropertyRequest;
import com.primehaven.property.dto.PropertyResponse;
import com.primehaven.property.exception.AccessDeniedException;
import com.primehaven.property.service.PropertyService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.web.servlet.context.ServletWebServerApplicationContext;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/properties")
public class PropertyController {

    private final PropertyService propertyService;

    @Value("${server.port:8082}")
    private int configuredPort;

    @Value("${eureka.instance.instance-id:${spring.application.name}:${server.port:8082}}")
    private String instanceId;

    @Autowired(required = false)
    private ServletWebServerApplicationContext webServerContext;

    public PropertyController(PropertyService propertyService) {
        this.propertyService = propertyService;
    }

    private int getRunningPort() {
        if (webServerContext != null && webServerContext.getWebServer() != null) {
            int actualPort = webServerContext.getWebServer().getPort();
            if (actualPort > 0) {
                return actualPort;
            }
        }
        return configuredPort;
    }

    @GetMapping(value = "/load-test", produces = MediaType.TEXT_PLAIN_VALUE)
    public ResponseEntity<String> loadTest() {
        int port = getRunningPort();
        String message = "Property Service handled request from port " + port + ".";
        return ResponseEntity.ok()
                .header("X-Handled-By-Instance", instanceId)
                .header("X-Handled-By-Port", String.valueOf(port))
                .body(message);
    }

    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> healthCheck() {
        Map<String, String> status = new HashMap<>();
        status.put("service", "property-service");
        status.put("status", "UP");
        return ResponseEntity.ok(status);
    }

    private void checkAgentRole(String userRole) {
        if (userRole == null || (!userRole.equals("ROLE_AGENT") && !userRole.equals("ROLE_ADMIN"))) {
            throw new AccessDeniedException("Access Denied: Only users with ROLE_AGENT can perform this operation.");
        }
    }

    @PostMapping
    public ResponseEntity<PropertyResponse> createProperty(
            @RequestHeader(name = "X-User-Role", required = false) String userRole,
            @Valid @RequestBody PropertyRequest request) {
        checkAgentRole(userRole);
        PropertyResponse created = propertyService.createProperty(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @GetMapping
    public ResponseEntity<List<PropertyResponse>> getAllProperties(
            @RequestParam(name = "city", required = false) String city,
            @RequestParam(name = "status", required = false) String status,
            @RequestParam(name = "maxPrice", required = false) BigDecimal maxPrice) {
        List<PropertyResponse> properties = propertyService.getAllProperties(city, status, maxPrice);
        return ResponseEntity.ok(properties);
    }

    @GetMapping("/{id}")
    public ResponseEntity<PropertyResponse> getPropertyById(@PathVariable("id") Long id) {
        PropertyResponse property = propertyService.getPropertyById(id);
        return ResponseEntity.ok(property);
    }

    @PutMapping("/{id}")
    public ResponseEntity<PropertyResponse> updateProperty(
            @PathVariable("id") Long id,
            @RequestHeader(name = "X-User-Role", required = false) String userRole,
            @Valid @RequestBody PropertyRequest request) {
        checkAgentRole(userRole);
        PropertyResponse updated = propertyService.updateProperty(id, request);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Map<String, String>> deleteProperty(
            @PathVariable("id") Long id,
            @RequestHeader(name = "X-User-Role", required = false) String userRole) {
        checkAgentRole(userRole);
        propertyService.deleteProperty(id);
        Map<String, String> response = new HashMap<>();
        response.put("message", "Property deleted successfully");
        return ResponseEntity.ok(response);
    }

    @GetMapping("/{id}/availability")
    public ResponseEntity<PropertyAvailabilityResponse> checkAvailability(@PathVariable("id") Long id) {
        PropertyAvailabilityResponse availability = propertyService.checkAvailability(id);
        return ResponseEntity.ok(availability);
    }
}
