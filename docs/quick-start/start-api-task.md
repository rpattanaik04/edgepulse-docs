---
topic_type: task
---

# Start the API

Install the dependencies and start the EdgePulse demo server.

The server provides the REST API and the dashboard on port 8000. Keep it running for the rest of the quick start.

## Prerequisites

- You meet the [quick start requirements](requirements-reference.md).

## Steps

1. Open a terminal and go to the `api-demo` folder.

    ```bash
    cd edgepulse-docs/api-demo
    ```

2. Create and activate a virtual environment.

    ```bash
    python -m venv .venv
    source .venv/bin/activate        # Windows: .venv\Scripts\activate
    ```

3. Install the dependencies.

    ```bash
    pip install -r requirements.txt
    ```

4. Start the server.

    ```bash
    uvicorn app.main:app --port 8000
    ```

## Result

The terminal shows these lines. Leave the server running.

```text
INFO:     Application startup complete.
INFO:     Uvicorn running on http://127.0.0.1:8000 (Press CTRL+C to quit)
```
