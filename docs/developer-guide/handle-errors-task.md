---
topic_type: task
---

# Handle API errors

Catch an API error and read its code.

Check `error.code`, not the message text. Codes are stable, and messages can change.

## Prerequisites

- You saved [the reusable client](reusable-client-reference.md).

## Steps

1. Call an endpoint with an ID that does not exist, and catch the error.

    ```python
    from edgepulse_client import EdgePulseClient, EdgePulseError

    client = EdgePulseClient()
    try:
        client.request("GET", "/api/v1/devices/dev_9999")
    except EdgePulseError as error:
        print(error.status, error.code)   # 404 device_not_found
    ```

## Result

The script prints `404 device_not_found`. The full list of codes is in the [API reference](../api/reference.md#error-codes).
