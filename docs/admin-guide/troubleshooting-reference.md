---
topic_type: reference
---

# Troubleshooting administration

This topic lists common administrator problems with their causes and solutions.

Find your problem in the table.

## Problems

| Problem | Cause | Solution |
|---|---|---|
| The new credentials return `401`. | The variables were not set in the terminal that started the server. | Stop the server, set the variables, and start the server again in the same terminal. |
| Clients get `401` after a restart. | The restart invalidated all tokens. | Clients request a new token. |
| **Register** shows "The request contains invalid data." | A field is too short or too long. | Follow the length rules in [Register a device](register-device-task.md). |
| A device you added is gone. | The server restarted. | Register the device again. See [Limitations of the demo installation](limitations-reference.md). |

## Related topics

- [Authentication guide](../api/authentication/index.md)
- [API reference](../api/reference.md)
