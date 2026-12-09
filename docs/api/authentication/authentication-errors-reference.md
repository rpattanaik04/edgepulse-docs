---
topic_type: reference
---

# Authentication errors

These are the errors that the token flow can return.

All errors use the standard EdgePulse error format.

## Error codes

| Status | Code | Cause | Solution |
|---|---|---|---|
| 401 | `invalid_credentials` | The client ID or secret is wrong. | Check the credentials. |
| 401 | `unauthorized` | The token is missing, mistyped or expired. | Send the `Authorization` header, or request a new token. |
| 422 | `validation_error` | The token request is missing `client_id` or `client_secret`. | Send both fields. See `error.details`. |

## Example of a failed token request

```json
{
    "error": {
        "code": "invalid_credentials",
        "message": "The client ID or client secret is incorrect."
    }
}
```
