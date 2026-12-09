---
topic_type: task
---

# Handle an expired token

Renew a token and retry a request that failed because the token expired.

A token stops working after 3600 seconds. The API then returns status `401` with the code `unauthorized`. There is no refresh token.

## Steps

1. Detect status `401` with the code `unauthorized`.
2. Request a new token. See [Get a token with curl](get-token-curl-task.md).
3. Retry the original request once with the new token.

## Result

The retried request succeeds.

!!! note
    The [developer guide](../../developer-guide/index.md) contains a Python client that does this for you.
