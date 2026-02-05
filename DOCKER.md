# Docker Setup

## Prerequisites

- Docker installed
- Docker Compose installed

## How to Run

1. **Start the application:**
   ```bash
   docker-compose up -d
   ```

2. **Access the application:**
   ```
   http://localhost:3000
   ```

3. **Stop the application:**
   ```bash
   docker-compose down
   ```

## Rebuild After Changes

```bash
docker-compose up -d --build
```

## View Logs

```bash
docker-compose logs -f frontend
```
