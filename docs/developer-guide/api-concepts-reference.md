---
topic_type: reference
---

# API concepts for developers

These are the API facts that the examples rely on.

Use this table when you read or write client code.

## Concepts

| Concept | What to know |
|---|---|
| **Base URL** | `http://localhost:8000` for a local installation. Set `EDGEPULSE_URL` to use another address. |
| **Token** | Valid for 3600 seconds. See the [authentication guide](../api/authentication/index.md). |
| **Paging** | List endpoints use `limit` and `offset`. The response `total` is the number of matching items. |
| **Errors** | Every error is JSON with `error.code`, `error.message` and, for validation errors, `error.details`. |
| **Timestamps** | ISO 8601 in UTC, for example `2026-11-20T05:48:34Z`. |
