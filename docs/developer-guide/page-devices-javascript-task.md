---
topic_type: task
---

# Page through devices in JavaScript

Read all devices two at a time to understand `limit`, `offset` and `total`.

This is tutorial 3. It uses Node.js and `fetch`.

## Prerequisites

- Node.js 18 or later.
- You completed [Simulate a device that raises an alert](simulate-device-task.md), so that `dev_1005` shows `online`.

## Steps

1. Save this code as `examples/node/list_devices.mjs`.

    ```javascript
    // Page through all devices, two at a time, to show how limit and offset work.
    const BASE_URL = "http://localhost:8000";
    const PAGE_SIZE = 2;
    
    const { access_token } = await (
      await fetch(`${BASE_URL}/api/v1/auth/token`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ client_id: "demo-client", client_secret: "demo-secret" }),
      })
    ).json();
    
    let offset = 0;
    let total = Infinity;
    while (offset < total) {
      const response = await fetch(`${BASE_URL}/api/v1/devices?limit=${PAGE_SIZE}&offset=${offset}`, {
        headers: { Authorization: `Bearer ${access_token}` },
      });
      const page = await response.json();
      total = page.total;
      console.log(`Page ${offset / PAGE_SIZE + 1} (offset ${offset}):`);
      for (const device of page.items) {
        console.log(`  ${device.id}  ${device.name}  [${device.status}]`);
      }
      offset += PAGE_SIZE;
    }
    console.log(`Done. ${total} devices.`);
    ```

2. Run it from the `examples/node` folder.

    ```bash
    node list_devices.mjs
    ```

## Result

```text
Page 1 (offset 0):
  dev_1001  Boiler Gateway 01  [online]
  dev_1002  Compressor Sensor 02  [online]
Page 2 (offset 2):
  dev_1003  Turbine Monitor 03  [online]
  dev_1004  Pump Controller 04  [maintenance]
Page 3 (offset 4):
  dev_1005  Cooling Unit Gateway 05  [online]
Done. 5 devices.
```

The loop requested two devices at a time and advanced `offset` by two. It stopped when `offset` reached `total`, which the first response reported as 5.
