---
topic_type: concept
---

# About EdgePulse errors

Every API error uses the same format.

The `error.code` value is stable. Use it, not the message text, to decide what to do.

## Error format

```json
{
  "error": {
    "code": "device_not_found",
    "message": "No device exists with the given ID."
  }
}
```

Validation errors also include `error.details`, with one item for each field that has a problem.
