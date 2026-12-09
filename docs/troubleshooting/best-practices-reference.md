---
topic_type: reference
---

# Troubleshooting best practices

These recommendations make errors easier to handle and report.

Apply them in your client code and support requests.

## Recommendations

- Handle errors by `error.code`, not by message text.
- Get a new token and retry once when you receive `unauthorized`.
- Never post tokens or client secrets in a support request.

## Related topics

- [API reference: error codes](../api/reference.md#error-codes)
- [FAQ](../help-center/faq.md)
