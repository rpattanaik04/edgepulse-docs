---
topic_type: task
---

# Update your client for 1.2

Change your client code to read the new error format, and then upgrade the server.

Update the client before you upgrade the server, so that you can test against a 1.2 instance.

## Prerequisites

- Access to the source code of your API client.
- A test instance of EdgePulse 1.2.

## Steps

1. Back up your client code, or create a Git branch.
2. Find every place that reads `detail` from an error response.
3. Replace each one with the new fields.

    Before:

    ```python
    message = response.json()["detail"]
    ```

    After:

    ```python
    error = response.json()["error"]
    code, message = error["code"], error["message"]
    ```

4. Decide actions by `error.code`, for example, get a new token for `unauthorized`.
5. Upgrade the server to 1.2.
6. Run your tests against the upgraded server.

## Result

Call a device that does not exist. The response is:

```json
{
  "error": {
    "code": "device_not_found",
    "message": "No device exists with the given ID."
  }
}
```
