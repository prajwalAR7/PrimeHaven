package com.primehaven.auth.controller;

import com.primehaven.auth.dto.AuthResponse;
import com.primehaven.auth.dto.LoginRequest;
import com.primehaven.auth.dto.RegisterRequest;
import com.primehaven.auth.dto.TokenValidationResponse;
import com.primehaven.auth.service.AuthService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.web.servlet.context.ServletWebServerApplicationContext;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    @Value("${server.port:8081}")
    private int configuredPort;

    @Value("${eureka.instance.instance-id:${spring.application.name}:${server.port:8081}}")
    private String instanceId;

    @Autowired(required = false)
    private ServletWebServerApplicationContext webServerContext;

    public AuthController(AuthService authService) {
        this.authService = authService;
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
        String message = "Auth Service handled request from port " + port + ".";
        return ResponseEntity.ok()
                .header("X-Handled-By-Instance", instanceId)
                .header("X-Handled-By-Port", String.valueOf(port))
                .body(message);
    }

    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> healthCheck() {
        Map<String, String> status = new HashMap<>();
        status.put("service", "auth-service");
        status.put("status", "UP");
        return ResponseEntity.ok(status);
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegisterRequest request) {
        AuthResponse response = authService.register(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest request) {
        AuthResponse response = authService.login(request);
        return ResponseEntity.ok(response);
    }

    @GetMapping("/validate")
    public ResponseEntity<TokenValidationResponse> validateToken(
            @RequestHeader(name = "Authorization", required = false) String authHeader) {
        TokenValidationResponse response = authService.validateToken(authHeader);
        if (!response.isValid()) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
        }
        return ResponseEntity.ok(response);
    }
}
