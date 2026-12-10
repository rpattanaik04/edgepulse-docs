---
topic_type: reference
---

# Startup options

These options change how the server starts.

Add them to the `uvicorn` command.

## Options

| Option | Purpose | Example |
|---|---|---|
| `--port` | Use a different port. | `--port 8001` |
| `--host` | Listen on all network interfaces. The default is `127.0.0.1`, which accepts connections only from your computer. | `--host 0.0.0.0` |

!!! warning "Do not expose the demo API to an untrusted network"
    The demo API does not use HTTPS, and its default credentials are public. Before you use `--host 0.0.0.0`, [change the credentials](../admin-guide/change-credentials-task.md) and place the server behind a service that provides HTTPS.
