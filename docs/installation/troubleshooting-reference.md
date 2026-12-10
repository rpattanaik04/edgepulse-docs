---
topic_type: reference
---

# Troubleshooting the installation

This topic lists common installation problems and their solutions.

Find the symptom in the table. For other problems, see the [Troubleshooting guide](../troubleshooting/index.md).

## Problems and solutions

| Problem | Cause | Solution |
|---|---|---|
| `python: command not found` | Python is not installed or is not on the path. | Install Python 3.10 or later. On some systems, use `python3` instead. |
| `uvicorn: command not found` | The environment is not active, or the dependencies are not installed. | Activate the environment, then run `pip install -r requirements.txt`. |
| `ModuleNotFoundError: No module named 'app'` | You started the server from the wrong folder. | Run the command from the `api-demo` folder. |
| An "address already in use" error | Another program uses the port. | Use `--port` with a free port. |
| The dashboard does not open from another computer | The server listens only on `127.0.0.1`. | Start with `--host 0.0.0.0`, after you read the warning in [Startup options](startup-options-reference.md). |
| The Swagger UI page is blank | Swagger UI loads its files from a public content delivery network (CDN). Your network may block it. | Allow access to `cdn.jsdelivr.net`, or use the dashboard and `curl` instead. |

## Related topics

- [Quick start](../quick-start/index.md)
- [Administrator guide](../admin-guide/index.md)
- [Product overview](../overview/index.md)
