---
topic_type: reference
---

# API errors

This table lists every error that the API returns.

Use the `error.code` column to find your error.

## Error codes

| Status | `error.code` | Cause | Fix |
|---|---|---|---|
| 401 | `invalid_credentials` | The client ID or secret is wrong. | Check `EDGEPULSE_CLIENT_ID` and `EDGEPULSE_CLIENT_SECRET`. |
| 401 | `unauthorized` | The token is missing, invalid or older than 3600 seconds. | Request a new token. See the [API authentication guide](../api/authentication/index.md). |
| 404 | `device_not_found` | The device ID does not exist. | List devices and copy the ID. |
| 404 | `alert_not_found` | The alert ID does not exist. | List alerts and copy the ID. |
| 409 | `alert_already_acknowledged` | Another user acknowledged the alert. | Refresh the list. No action is needed. |
| 422 | `validation_error` | A field is missing or outside its range. | Read `error.details`. Each item names the field and the problem. |

See also the [API reference](../api/reference.md#error-codes).
