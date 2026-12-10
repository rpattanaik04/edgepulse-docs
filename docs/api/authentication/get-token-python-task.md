---
topic_type: task
---

# Get a token in Python

Request a token and list devices with a Python script.

The script uses the `requests` package.

## Prerequisites

- Python 3.10 or later and the `requests` package.
- A running API. See [Authentication requirements](requirements-reference.md).

## Steps

1. Save this code as `get_token.py`.

    ```python
import requests
    
    BASE_URL = "http://localhost:8000"
    
    response = requests.post(
        f"{BASE_URL}/api/v1/auth/token",
        json={"client_id": "demo-client", "client_secret": "demo-secret"},
        timeout=90,
    )
    response.raise_for_status()
    token = response.json()
    
    print("Token type:", token["token_type"])
    print("Expires in:", token["expires_in"], "seconds")
    
    devices = requests.get(
        f"{BASE_URL}/api/v1/devices",
        headers={"Authorization": f"Bearer {token['access_token']}"},
        timeout=90,
    )
    print("Devices request status:", devices.status_code)
    print("Devices returned:", devices.json()["total"])
    ```

2. Run `python get_token.py`.

## Result

The script prints:

```text
Token type: Bearer
Expires in: 3600 seconds
Devices request status: 200
Devices returned: 5
```
