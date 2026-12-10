---
topic_type: concept
---

# About API authentication

The EdgePulse API uses bearer tokens.

Your application exchanges a client ID and secret for a short-lived access token, and then sends that token with every request. This keeps the secret out of regular traffic.

## Which endpoints need a token

Only two endpoints work without a token: `GET /api/v1/health` and `POST /api/v1/auth/token`. Every other endpoint requires one.

## The token life cycle

![Sequence diagram. The client requests a token with its credentials and receives it. The client calls the devices endpoint with the token and receives a device list. After 3600 seconds, the same call with the expired token returns 401 Unauthorized. The client requests a new token and receives it.](../../assets/diagrams/exports/token-flow.png)

*Figure 1. The token life cycle.*

A token is valid for 3600 seconds. There is no refresh token. When a token expires, your application requests a new one.
