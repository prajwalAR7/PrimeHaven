# PrimeHaven — Production-Grade Load Balancing Architecture

Comprehensive documentation for the client-side load balancing, service discovery, high-availability multi-instance scaling, and failover design of the **PrimeHaven Real Estate Network** platform.

---

## 1. Architecture Overview

PrimeHaven is structured as an enterprise-grade Spring Boot microservices platform. The load balancing architecture separates concerns across routing, discovery, inter-service orchestration, and data persistence:

- **Eureka Service Registry (`eureka-server:8761`)**: Acts as the centralized discovery registry where all microservice instances announce their network coordinates, application names, unique instance IDs, and Actuator health statuses.
- **Spring Cloud API Gateway (`api-gateway:8080`)**: The single entry point for all external traffic. Integrates with Spring Security (reactive WebFlux) and custom `JwtAuthenticationFilter`, routing incoming requests dynamically to downstream instances via `lb://<SERVICE-NAME>`.
- **Spring Cloud LoadBalancer**: Built-in reactive client-side load balancer implementing **Round-Robin** request distribution across registered healthy instances.
- **OpenFeign Inter-Service Communication**: Used in `inquiry-service` to call `property-service` and `visit-service` with client-side load balancing over Eureka.
- **PostgreSQL Databases**: Dedicated relational schemas (`primehaven_auth_db`, `primehaven_property_db`, `primehaven_visit_db`, `primehaven_inquiry_db`) that support multiple concurrent service instances connecting to the same shared schema seamlessly.

---

## 2. Architecture Diagram

```mermaid
flowchart TD
    Client["Client / Postman / Frontend"] -->|HTTP Requests| Gateway["Spring Cloud API Gateway\n(:8080)\n[RoundRobinLoadBalancer + JWT Filter]"]
    
    subgraph Registry["Service Discovery & Registry"]
        Eureka["Netflix Eureka Server\n(:8761)\n[Eviction Timer: 3s | Self-Preservation: OFF]"]
    end
    
    Gateway -.->|Fetch Registry & Heartbeats| Eureka
    
    subgraph AuthCluster["Auth Service Cluster"]
        Auth1["auth-service:8081\n(:8081)"]
    end

    subgraph PropertyCluster["Property Service Cluster (Scaled)"]
        Prop1["property-service:8082\n(:8082)"]
        Prop2["property-service:8085\n(:8085)"]
        Prop3["property-service:8086\n(:8086)"]
    end

    subgraph VisitCluster["Visit Service Cluster (Scaled)"]
        Visit1["visit-service:8083\n(:8083)"]
        Visit2["visit-service:8087\n(:8087)"]
    end

    subgraph InquiryCluster["Inquiry Service Cluster"]
        Inq1["inquiry-service:8084\n(:8084)"]
        Inq2["inquiry-service:8088\n(:8088)"]
    end

    Gateway -->|lb://AUTH-SERVICE| AuthCluster
    Gateway -->|lb://PROPERTY-SERVICE (Round-Robin)| PropertyCluster
    Gateway -->|lb://VISIT-SERVICE (Round-Robin)| VisitCluster
    Gateway -->|lb://INQUIRY-SERVICE (Round-Robin)| InquiryCluster

    InquiryCluster -.->|OpenFeign lb://PROPERTY-SERVICE| PropertyCluster
    InquiryCluster -.->|OpenFeign lb://VISIT-SERVICE| VisitCluster

    Prop1 -.->|Heartbeat (5s)| Eureka
    Prop2 -.->|Heartbeat (5s)| Eureka
    Prop3 -.->|Heartbeat (5s)| Eureka
    Auth1 -.->|Heartbeat (5s)| Eureka
    Visit1 -.->|Heartbeat (5s)| Eureka
    Inq1 -.->|Heartbeat (5s)| Eureka

    subgraph Database["PostgreSQL 16+ (:5432)"]
        DB1[("primehaven_auth_db")]
        DB2[("primehaven_property_db")]
        DB3[("primehaven_visit_db")]
        DB4[("primehaven_inquiry_db")]
    end

    AuthCluster --> DB1
    PropertyCluster --> DB2
    VisitCluster --> DB3
    InquiryCluster --> DB4
```

---

## 3. Dependencies Added & Verified

All microservices leverage modern Spring Boot 3.5.x and Spring Cloud 2025.x release dependencies:

1. **`spring-cloud-starter-loadbalancer`**: Client-side reactive load balancing engine integrated in `api-gateway` and `inquiry-service` (via OpenFeign).
2. **`spring-cloud-starter-netflix-eureka-client`**: Eureka client registration, lease renewal, and registry caching.
3. **`spring-cloud-starter-gateway-server-webflux`**: Non-blocking reactive routing engine.
4. **`spring-boot-starter-actuator`**: Exposes `/actuator/health` utilized by Eureka client health check.
5. **`spring-boot-starter-validation` & PostgreSQL Driver**: Input validation and persistence drivers across all microservices.

---

## 4. Configuration Changes for Multi-Instance & Load Balancing

### A. Dynamic Instance Identification (Port & Host Decoupling)
Previously, each microservice had hardcoded `eureka.instance.instance-id=<name>:<port>`, preventing multiple instances from running on separate ports without overriding each other.

Updated in all microservices (`application.properties`):
```properties
eureka.instance.prefer-ip-address=true
eureka.instance.instance-id=${spring.application.name}:${server.port}
eureka.instance.lease-renewal-interval-in-seconds=5
eureka.instance.lease-expiration-duration-in-seconds=10
eureka.client.healthcheck.enabled=true
eureka.client.registry-fetch-interval-seconds=3
```

### B. Fast Eviction & Failover Tuning
- **Eureka Server (`eureka-server`)**:
  ```properties
  eureka.server.enable-self-preservation=false
  eureka.server.eviction-interval-timer-in-ms=3000
  ```
- **API Gateway (`api-gateway`)**:
  ```properties
  eureka.client.registry-fetch-interval-seconds=3
  spring.cloud.loadbalancer.cache.enabled=true
  spring.cloud.loadbalancer.cache.ttl=3s
  spring.cloud.gateway.httpclient.connect-timeout=3000
  spring.cloud.gateway.httpclient.response-timeout=5s
  server.shutdown=graceful
  spring.lifecycle.timeout-per-shutdown-phase=10s
  ```

### C. Environment-Based Overrides
Database URLs and Eureka endpoints now support clean environment overrides for containerization without touching source properties:
```properties
spring.datasource.url=jdbc:postgresql://${DB_HOST:localhost}:${DB_PORT:5432}/<database_name>
spring.datasource.username=${DB_USERNAME:postgres}
spring.datasource.password=${DB_PASSWORD:sunny@2617}
eureka.client.service-url.defaultZone=${EUREKA_CLIENT_SERVICEURL_DEFAULTZONE:http://${EUREKA_HOST:localhost}:8761/eureka/}
```

---

## 5. How Load Balancing Works

1. **Service Registration**: When an instance starts (e.g., `property-service` on port 8082, 8085, or 8086), it registers with Eureka under the application name `PROPERTY-SERVICE` with its unique instance ID `property-service:<port>`.
2. **Registry Fetch**: The API Gateway periodically fetches the service registry every 3 seconds and caches the active instances.
3. **Round-Robin Selection**: When a request arrives at `http://localhost:8080/api/properties/**`, Spring Cloud LoadBalancer's `RoundRobinLoadBalancer` retrieves the healthy instances list and increments an atomic counter, cycling through:
   - Request 1 ➔ `property-service:8082`
   - Request 2 ➔ `property-service:8085`
   - Request 3 ➔ `property-service:8086`
   - Request 4 ➔ `property-service:8082` (repeating the sequence)
4. **Inter-Service Orchestration**: When `inquiry-service` schedules an inspection, its OpenFeign `@FeignClient(name = "property-service")` similarly load-balances availability queries across the same pool.

### Limitations of Round-Robin:
Round-robin distributes requests equally in count, but **does not guarantee equal CPU or memory utilization**:
- Short queries (e.g., cached ID lookups) consume fewer CPU cycles than complex queries (e.g., large multi-filter property searches).
- If one instance handles heavier queries, round-robin still sends the exact same number of subsequent requests to it.
- In high-throughput production, weighted response-time or least-active-connections strategies can be evaluated if workloads vary dramatically.

---

## 6. How to Start Multiple Service Instances

### Native Java / Maven Execution

#### Step 1: Start Eureka Server
```powershell
java -jar .\infrastructure\eureka-server\target\eureka-server-0.0.1-SNAPSHOT.jar
```
*(Wait ~10 seconds for Eureka to start on port 8761)*

#### Step 2: Start API Gateway
```powershell
java -jar .\infrastructure\api-gateway\target\api-gateway-0.0.1-SNAPSHOT.jar
```

#### Step 3: Start 3 Instances of Property Service
Open 3 separate terminals:
- **Terminal 1 (Port 8082):**
  ```powershell
  java -jar .\services\property-service\target\property-service-0.0.1-SNAPSHOT.jar --server.port=8082
  ```
- **Terminal 2 (Port 8085):**
  ```powershell
  java -jar .\services\property-service\target\property-service-0.0.1-SNAPSHOT.jar --server.port=8085
  ```
- **Terminal 3 (Port 8086):**
  ```powershell
  java -jar .\services\property-service\target\property-service-0.0.1-SNAPSHOT.jar --server.port=8086
  ```

#### Step 4: (Optional) Scale Visit and Inquiry Services
- **Visit Service Instances:**
  ```powershell
  java -jar .\services\visit-service\target\visit-service-0.0.1-SNAPSHOT.jar --server.port=8083
  java -jar .\services\visit-service\target\visit-service-0.0.1-SNAPSHOT.jar --server.port=8087
  ```
- **Inquiry Service Instances:**
  ```powershell
  java -jar .\services\inquiry-service\target\inquiry-service-0.0.1-SNAPSHOT.jar --server.port=8084
  java -jar .\services\inquiry-service\target\inquiry-service-0.0.1-SNAPSHOT.jar --server.port=8088
  ```

---

## 7. Docker Execution Instructions

Complete containerization configuration is provided in `docker-compose.yml` and individual `Dockerfile`s across all modules.

To build and run all services in Docker:
```bash
# 1. Package all jar files
mvn clean package -DskipTests

# 2. Build and launch all containers
docker-compose up --build -d

# 3. Check running containers
docker-compose ps

# 4. View logs
docker-compose logs -f api-gateway
```

---

## 8. Dedicated Verification Endpoints

Each microservice exposes a dedicated, lightweight load-test endpoint to identify the specific handling instance:

| Service | Direct Port(s) | Gateway URL | Expected Response |
| :--- | :--- | :--- | :--- |
| **Property Service** | 8082, 8085, 8086 | `http://localhost:8080/api/properties/load-test` | `Property Service handled request from port <port>.` |
| **Auth Service** | 8081 | `http://localhost:8080/api/auth/load-test` | `Auth Service handled request from port 8081.` |
| **Visit Service** | 8083, 8087 | `http://localhost:8080/api/visits/load-test` | `Visit Service handled request from port <port>.` |
| **Inquiry Service** | 8084, 8088 | `http://localhost:8080/api/inquiries/load-test` | `Inquiry Service handled request from port <port>.` |

Additionally, responses include diagnostic HTTP headers:
- `X-Handled-By-Instance: property-service:<port>`
- `X-Handled-By-Port: <port>`

---

## 9. Actual Live Verification Test Results

### Test A: 30-Request Round-Robin Test (3 Instances: 8082, 8085, 8086)

**Command:**
```powershell
for ($i = 1; $i -le 30; $i++) {
    curl.exe -s http://localhost:8080/api/properties/load-test
}
```

**Distribution Summary:**
| Handling Port | Requests Handled | Percentage |
| :--- | :---: | :---: |
| **Port 8082** | 10 | 33.33% |
| **Port 8085** | 10 | 33.33% |
| **Port 8086** | 10 | 33.33% |
| **Total** | **30** | **100%** |

*Result:* Perfect, strict round-robin rotation across all 3 active instances.

---

### Test B: Dynamic Failover Test (Stopping Port 8085)

1. **Action:** Instance on port 8085 stopped via SIGTERM (`Stop-Process`).
2. **Observation:** Eureka detects lease expiration within 10 seconds and prunes `property-service:8085`.
3. **Execution:** 10 subsequent requests sent to `http://localhost:8080/api/properties/load-test`.
4. **Result:**
   - **Port 8082:** 5 requests (50%)
   - **Port 8086:** 5 requests (50%)
   - **Port 8085:** 0 requests (0%)
   - **Errors:** 0

*Result:* Seamless failover with traffic smoothly distributed across remaining healthy nodes.

---

### Test C: Self-Healing Recovery Test (Restarting Port 8085)

1. **Action:** Restarted instance on port 8085.
2. **Observation:** Re-registered with Eureka within ~8 seconds.
3. **Execution:** 9 subsequent requests sent to `http://localhost:8080/api/properties/load-test`.
4. **Result:**
   - **Port 8082:** 3 requests (33.33%)
   - **Port 8085:** 3 requests (33.33%)
   - **Port 8086:** 3 requests (33.33%)

*Result:* Automatic discovery and traffic re-balancing without requiring gateway restarts.

---

## 10. Troubleshooting Guide

1. **Instance Not Showing in Eureka**:
   - Check if Eureka Server is running: `curl http://localhost:8761/actuator/health`
   - Check service console logs for `DiscoveryClient_... registering service... status: 204`.
   - Ensure the port override passed in CLI `--server.port=XXXX` matches an open port.
2. **Gateway Returning 503 Service Unavailable**:
   - Give Eureka client up to 5 seconds to perform its initial registry synchronization.
   - Verify route mapping uses uppercase service name matching Eureka registry: `lb://PROPERTY-SERVICE`.
3. **Port Conflicts**:
   - Run `Get-NetTCPConnection -State Listen` in PowerShell to verify no duplicate processes are holding ports 8080, 8081, 8082, 8083, 8084, 8085, 8086, 8761.

