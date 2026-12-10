---
topic_type: task
---

# Change the API credentials

Replace the default client ID and client secret with your own values.

The default credentials are public. Replace them before you make the API reachable from any other computer.

## Prerequisites

- Access to the terminal that runs the server.
- A new client ID and a strong client secret.

## Steps

1. Stop the server with **Ctrl+C**.
2. Set the two environment variables, and then start the server in the same terminal.

    Linux, macOS and Git Bash:

    ```bash
    export EDGEPULSE_CLIENT_ID=ops-team
    export EDGEPULSE_CLIENT_SECRET='<your-secret>'
    uvicorn app.main:app --port 8000
    ```

    Windows Command Prompt:

    ```text
    set EDGEPULSE_CLIENT_ID=ops-team
    set EDGEPULSE_CLIENT_SECRET=<your-secret>
    uvicorn app.main:app --port 8000
    ```

3. Request a token with the new credentials to verify the change.

    ```bash
    curl -X POST http://localhost:8000/api/v1/auth/token \
      -H "Content-Type: application/json" \
      -d '{"client_id": "ops-team", "client_secret": "<your-secret>"}'
    ```

    !!! note "Restarting signs everyone out"
        Access tokens are held in memory. When you restart the server, every existing token becomes invalid, and clients must request a new one.

    !!! warning "The sign-in form still pre-fills the demo values"
        The dashboard sign-in form always shows the demo credentials as defaults. Enter your own credentials. To remove the defaults, edit the two `value` attributes in `api-demo/app/static/dashboard.html`.

## Result

The request returns status `200` and a token. A request with the old `demo-client` credentials returns status `401`.
