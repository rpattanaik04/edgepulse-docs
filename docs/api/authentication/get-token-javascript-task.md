---
topic_type: task
---

# Get a token in JavaScript

Request a token and list devices with a Node.js script.

The script uses `fetch`, which Node.js 18 and later include.

## Prerequisites

- Node.js 18 or later.
- A running API. See [Authentication requirements](requirements-reference.md).

## Steps

1. Save this code as `get_token.mjs`.

    ```javascript
const BASE_URL = "http://localhost:8000";
    
    const tokenResponse = await fetch(`${BASE_URL}/api/v1/auth/token`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ client_id: "demo-client", client_secret: "demo-secret" }),
    });
    if (!tokenResponse.ok) {
      const { error } = await tokenResponse.json();
      throw new Error(`${tokenResponse.status} ${error.code}: ${error.message}`);
    }
    const token = await tokenResponse.json();
    console.log("Token type:", token.token_type);
    console.log("Expires in:", token.expires_in, "seconds");
    
    const devices = await fetch(`${BASE_URL}/api/v1/devices`, {
      headers: { Authorization: `Bearer ${token.access_token}` },
    });
    console.log("Devices request status:", devices.status);
    console.log("Devices returned:", (await devices.json()).total);
    ```

2. Run `node get_token.mjs`.

## Result

The script prints the same four lines as the [Python example](get-token-python-task.md).
