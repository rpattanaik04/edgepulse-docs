---
topic_type: reference
---

# Changes in 1.2

This topic compares the error formats of versions 1.1 and 1.2.

Use it to find the code that you must update.

## Differences

| Item | 1.1 | 1.2 |
|---|---|---|
| Error body | `{"detail": "Device not found"}` | `{"error": {"code": "device_not_found", "message": "..."}}` |
| Machine-readable code | Not available | `error.code` |
| Validation problems | One text string | One item per field in `error.details` |
