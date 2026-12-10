---
topic_type: task
---

# Start the server

Start the demo API with Uvicorn.

The server listens on port 8000 unless you choose another port. See [Startup options](startup-options-reference.md).

## Prerequisites

- You installed the demo API. See [Install the demo API](install-task.md).
- The environment is active, and you are in the `api-demo` folder.

## Steps

1. Run:

    ```bash
    uvicorn app.main:app --port 8000
    ```

## Result

The terminal shows these lines:

```text
INFO:     Application startup complete.
INFO:     Uvicorn running on http://127.0.0.1:8000 (Press CTRL+C to quit)
```
