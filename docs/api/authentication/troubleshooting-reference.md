---
topic_type: reference
---

# Troubleshooting authentication

This topic lists common authentication problems and their solutions.

Find the symptom in the table.

## Problems and solutions

| Problem | Cause | Solution |
|---|---|---|
| Every request returns `401`. | The header is wrong. | Use exactly `Authorization: Bearer <access_token>`, with one space after `Bearer`. |
| Requests worked, then returned `401`. | The token expired. | Request a new token. |
| Swagger UI returns `401` after **Authorize**. | The token was pasted with extra characters or expired. | Copy the token again, without quotation marks. |

## Related topics

- [API reference](../reference.md)
- [Developer guide](../../developer-guide/index.md)
- [Administrator guide](../../admin-guide/change-credentials-task.md)
