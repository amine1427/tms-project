# TMS Frontend (React + Vite)

Ce front est prêt pour ton backend Spring Cloud:
- Gateway: http://localhost:8080
- Eureka:  http://localhost:8761
- Fleet:   fleet-service (missions)
- Transport: transport-service (drivers, vehicles)

## Démarrage (3 clics)
1) Démarre tes services backend (ordre conseillé):
   - config-server (8888)
   - eureka-server (8761)
   - api-gateway (8080)
   - fleet-service (8082)
   - transport-service (8083)

2) Lancer le front:
```bash
npm install
npm run dev
```

3) Ouvre:
- http://localhost:5173

## API utilisée (via Gateway)
Le front appelle des URLs relatives en passant par le proxy Vite `/api` (pas de CORS).

- Missions (fleet-service via route Gateway dédiée):
  - GET  /api/fleet/missions
  - POST /api/fleet/missions
  - PUT  /api/fleet/missions/{id}
  - DELETE /api/fleet/missions/{id}

- Transport (via discovery locator du Gateway):
  - GET  /api/transport-service/drivers
  - GET  /api/transport-service/vehicles

Si tes routes Gateway sont différentes, modifie `src/config/endpoints.js`.

## Notes
- Si tu as activé une sécurité JWT au niveau du Gateway, ajoute un token dans `src/services/api.js`.
