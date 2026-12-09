---
topic_type: reference
---

# Authentication best practices

These recommendations keep credentials and tokens safe.

Follow them in any application that calls the API.

## Recommendations

- Request a token once and reuse it until it expires. Do not request a token for every call.
- Keep the client secret out of source code and out of Git. Read it from an environment variable.
- Send tokens only over HTTPS when you use a hosted API.
- Never print or log a full token.
- Treat the demo credentials as public.
