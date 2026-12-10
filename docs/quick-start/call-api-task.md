---
topic_type: task
---

# Call the API

Check that the API runs, get an access token and list devices.

Every API request except the health check needs a bearer token. The token lasts 3600 seconds.

## Prerequisites

- The server is running. See [Start the API](start-api-task.md).
- You use a bash-style shell.

## Steps

1. Check that the API is running.

    ```bash
    curl http://localhost:8000/api/v1/health
    ```

    The response shows `"status":"ok"`.

    ```json
    {"status":"ok","version":"1.2.0","time":"2026-11-20T05:48:34.555743Z"}
    ```

2. Request an access token and store it in a shell variable.

    ```bash
    TOKEN=$(curl -s -X POST http://localhost:8000/api/v1/auth/token \
      -H "Content-Type: application/json" \
      -d '{"client_id": "demo-client", "client_secret": "demo-secret"}' \
      | sed -E 's/.*"access_token":"([^"]+)".*/\1/')
    ```

    !!! note
        The token lasts 3600 seconds. After that, repeat this step to get a new one.

3. List two online devices.

    ```bash
    curl -H "Authorization: Bearer $TOKEN" \
      "http://localhost:8000/api/v1/devices?status=online&limit=2"
    ```

## Result

The response is a JSON object with an `items` array that contains `dev_1001` and `dev_1002`, and a `total` of 3. See the [API reference](../api/reference.md#list-devices) for the complete response.
