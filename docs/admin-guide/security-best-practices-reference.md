---
topic_type: reference
---

# Security best practices

Follow these recommendations to secure an EdgePulse installation.

The demo installation has limited security features, so these steps matter before you expose it to other computers.

## Recommendations

- Replace the default credentials before you make the API reachable from any other computer.
- Do not commit the client secret to Git. Set it as an environment variable on the host.
- Use HTTPS. The application does not provide it, so use a host or reverse proxy that does.
- Keep the default `--host 127.0.0.1` unless clients on other computers must connect.
- Treat any installation that uses the default credentials as public.
