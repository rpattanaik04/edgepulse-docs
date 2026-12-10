---
topic_type: task
---

# Find devices and alerts that need attention

List every device that is not online and every alert that nobody has acknowledged.

This is tutorial 1. It uses the reusable client to page through devices and to filter alerts on the server.

## Prerequisites

- The API runs on fresh demo data. See [Developer guide requirements](requirements-reference.md).
- You saved [the reusable client](reusable-client-reference.md).

## Steps

1. Save this code as `examples/python/list_problem_devices.py`.

    ```python
    """List devices that need attention and alerts that nobody has acknowledged."""
    
    from edgepulse_client import EdgePulseClient
    
    client = EdgePulseClient()
    
    devices = [d for d in client.pages("/api/v1/devices") if d["status"] != "online"]
    print(f"Devices that need attention ({len(devices)}):")
    for device in devices:
        print(f"  {device['id']}  {device['name']:<26} {device['status']}")
    
    alerts = client.request("GET", "/api/v1/alerts", params={"state": "open"})
    print(f"Open alerts ({alerts['total']}):")
    for alert in alerts["items"]:
        print(f"  {alert['severity']:<9} {alert['device_id']}  {alert['message']}")
    ```

2. Run it from the `examples/python` folder.

    ```bash
    python list_problem_devices.py
    ```

## Result

```text
Devices that need attention (2):
  dev_1004  Pump Controller 04         maintenance
  dev_1005  Cooling Unit Gateway 05    offline
Open alerts (2):
  critical  dev_1003  Vibration 6.8 mm/s exceeds the 5.0 mm/s limit.
  warning   dev_1005  Device has not reported for 15 minutes.
```

The `pages` method requested the devices in pages of 100 and returned them one by one. The script kept the devices whose status is not `online`. A second request used the `state=open` filter to fetch only open alerts.
