# Microservices System (Catalog & Order)
**Група:** І41
**Виконав:** Микита Ткач

## Схема системи
```mermaid
graph TD
    Client -->|Port 8080| Gateway[Nginx Gateway]
    Gateway -->|/api/catalog| Catalog[Catalog Service]
    Gateway -->|/api/order| Order[Order Service]
    Order -->|HTTP| Catalog