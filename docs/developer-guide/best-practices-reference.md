---
topic_type: reference
---

# Developer best practices

These recommendations help you write reliable API code.

They apply to any client, not only the examples in this guide.

## Recommendations

- Reuse one client for many requests, so that the token is reused.
- Filter on the server with query parameters instead of downloading everything.
- Use a page size of 100 or less, because 100 is the maximum.
- Branch on `error.code`.
- Send timestamps in UTC.

## Related topics

- [API reference](../api/reference.md)
- [API authentication guide](../api/authentication/index.md)
- [Product overview](../overview/index.md)
