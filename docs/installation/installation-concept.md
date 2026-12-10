---
topic_type: concept
---

# About the installation

The EdgePulse demo API is one Python application.

A single server process provides the REST API, the dashboard and the interactive Swagger UI. The application keeps its data in memory, so it needs no database.

## Deployment

![Deployment diagram. Web browsers, curl and scripts connect to one Uvicorn server on port 8000, which serves the dashboard, Swagger UI and the REST API. The REST API reads and writes in-memory data that resets on restart.](../assets/diagrams/exports/deployment.png)

*Figure 1. EdgePulse deployment.*

Because the data is in memory, it returns to the original demo set each time the server restarts.
