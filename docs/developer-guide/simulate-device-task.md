---
topic_type: task
---

# Simulate a device that raises an alert

Send six readings for a device, the last one above the vibration limit, and confirm that the API raises a critical alert.

This is tutorial 2. The diagram shows the path from a reading to an acknowledged alert.

![Sequence diagram. A device or script posts a telemetry reading with vibration of 6.4 millimeters per second. The API stores the reading, sets the device online, and raises a critical alert, and then returns 201 Created. An operator lists open alerts and receives the new alert, and then acknowledges it.](../assets/diagrams/exports/telemetry-alert-flow.png)

*Figure 1. From a telemetry reading to an acknowledged alert.*

## Prerequisites

- You completed [Find devices and alerts that need attention](find-problem-devices-task.md), or you restarted the API.

## Steps

1. Save this code as `examples/python/simulate_device.py`.

    ```python
    """Simulate a device that sends readings, ending with a vibration spike."""
    
    import sys
    
    from edgepulse_client import EdgePulseClient
    
    DEVICE_ID = sys.argv[1] if len(sys.argv) > 1 else "dev_1005"
    
    # Temperature (°C), vibration (mm/s), pressure (kPa). The last reading is above the vibration limit.
    READINGS = [
        (70.1, 2.0, 402.0),
        (70.8, 2.2, 405.5),
        (71.4, 2.1, 404.0),
        (72.0, 2.6, 407.2),
        (72.9, 3.1, 409.8),
        (74.3, 6.1, 411.0),
    ]
    
    client = EdgePulseClient()
    before = client.request("GET", "/api/v1/alerts", params={"device_id": DEVICE_ID, "severity": "critical"})["total"]
    
    for temperature, vibration, pressure in READINGS:
        client.request(
            "POST",
            f"/api/v1/devices/{DEVICE_ID}/telemetry",
            json={"temperature_c": temperature, "vibration_mm_s": vibration, "pressure_kpa": pressure},
        )
    
    device = client.request("GET", f"/api/v1/devices/{DEVICE_ID}")
    after = client.request("GET", "/api/v1/alerts", params={"device_id": DEVICE_ID, "severity": "critical"})["total"]
    
    print(f"Sent {len(READINGS)} readings to {DEVICE_ID}.")
    print(f"Device status: {device['status']}")
    print(f"Critical alerts for {DEVICE_ID}: {before} before, {after} after")
    ```

2. Run it. You can pass another device ID as an argument.

    ```bash
    python simulate_device.py
    ```

## Result

```text
Sent 6 readings to dev_1005.
Device status: online
Critical alerts for dev_1005: 0 before, 1 after
```

The device `dev_1005` started as `offline`. Its first reading set it to `online`. The last reading had vibration of 6.1 mm/s, above 5.0, so the API raised one critical alert. Open the dashboard and select **Refresh** to see the alert.
