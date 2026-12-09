---
topic_type: task
---

# Use the token

Send the token with a request to an endpoint that needs authentication.

The API reads the token from the `Authorization` header.

## Prerequisites

- You have an access token. See [Get a token with curl](get-token-curl-task.md).

## Steps

1. Add the header `Authorization: Bearer <access_token>` to each request.

    ```bash
    curl http://localhost:8000/api/v1/devices \
      -H "Authorization: Bearer <access_token>"
    ```

## Result

The API returns status `200` and a list of devices.
