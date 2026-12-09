---
topic_type: task
---

# Check the health of the service

Send a request to the health endpoint to confirm that the API is running.

The endpoint needs no token. Use it for uptime monitoring.

## Steps

1. Send a request to the health endpoint.

    ```bash
    curl http://localhost:8000/api/v1/health
    ```

## Result

The response contains `"status":"ok"`, the API version and the server time in UTC.
