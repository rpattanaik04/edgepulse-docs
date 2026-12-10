---
topic_type: reference
---

# API documentation rules

These rules apply to every API description.

They keep the API reference accurate and consistent.

## Rules

- Describe every endpoint with: purpose, method and path, authentication, parameters, request body, response, status codes and an example.
- Use JSON examples taken from real responses of the running API. Do not hand-write response bodies.
- Format JSON with a four-space indent and keep field order the same as the API.
- Show timestamps in ISO 8601 format, in UTC. Example: `2026-11-18T07:54:32Z`.
- Use `<access_token>` as the placeholder for a token. Never publish a real token or secret.
- Document the standard error structure once, then link to it.

## Standard error structure

```json
{
    "error": {
        "code": "device_not_found",
        "message": "No device exists with the given ID."
    }
}
```
