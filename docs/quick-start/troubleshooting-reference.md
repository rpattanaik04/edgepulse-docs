---
topic_type: reference
---

# Troubleshooting the quick start

This topic lists common problems and their solutions.

Find the symptom in the table. For other problems, see the [Troubleshooting guide](../troubleshooting/index.md).

## Problems and solutions

| Problem | Cause | Solution |
|---|---|---|
| `uvicorn: command not found` | The virtual environment is not active, or the dependencies are not installed. | Activate the environment and run `pip install -r requirements.txt`. |
| An "address already in use" error when starting | Another program uses port 8000. | Start with another port, such as `--port 8001`, and use that port in every URL. |
| `401` with `unauthorized` | The token is missing, mistyped or expired. | Request a new token. |
| `TOKEN` is empty | The token request failed. | Run the token request without `-s` and read the error message. |
| The dashboard shows "Your session expired. Sign in again." | The token expired. | Sign in again. |
