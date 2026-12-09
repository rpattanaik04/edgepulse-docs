---
topic_type: task
---

# Verify the installation

Run the automated tests, check the service and open the user interfaces.

These checks confirm that the installation works.

## Prerequisites

- The server is running. See [Start the server](start-server-task.md).

## Steps

1. Run the automated tests. Open a second terminal, activate the environment, and run:

    ```bash
    cd edgepulse-docs/api-demo
    pytest
    ```

    **Result:** All tests pass. The last line looks like `17 passed in 0.44s`.

2. Check the service.

    ```bash
    curl http://localhost:8000/api/v1/health
    ```

    **Result:** The response contains `"status":"ok"`.

3. Open the user interfaces in a browser.

    | Page | Address |
    |---|---|
    | Dashboard | <http://localhost:8000/dashboard> |
    | Swagger UI | <http://localhost:8000/docs> |
    | OpenAPI specification | <http://localhost:8000/openapi.json> |
