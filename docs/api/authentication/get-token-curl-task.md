---
topic_type: task
---

# Get a token with curl

Request an access token from the command line.

You send your client credentials to the token endpoint and receive a token that is valid for 3600 seconds.

## Prerequisites

- See [Authentication requirements](requirements-reference.md).

## Steps

1. Send your credentials to the token endpoint.

    ```bash
    curl -X POST http://localhost:8000/api/v1/auth/token \
      -H "Content-Type: application/json" \
      -d '{"client_id": "demo-client", "client_secret": "demo-secret"}'
    ```

2. Copy the `access_token` value from the response.

## Result

The API returns status `200` and a response like this. The token value differs on every request.

```json
{
    "access_token": "<access_token>",
    "token_type": "Bearer",
    "expires_in": 3600
}
```
