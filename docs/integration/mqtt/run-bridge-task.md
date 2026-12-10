---
topic_type: task
---

# Run the MQTT bridge

Start the bridge, publish a test message and check that EdgePulse raised an alert.

The test reading has vibration of 6.1 mm/s, which is above the 5.0 mm/s limit, so the platform raises a critical alert.

## Prerequisites

- Your system meets the [MQTT integration requirements](requirements-reference.md).
- The EdgePulse API is running.

## Steps

1. Install the Python packages.

    ```bash
    pip install requests paho-mqtt
    ```

2. Set the broker address if the broker is not on `localhost:1883`.

    ```bash
    export MQTT_HOST=broker.example.com
    export MQTT_PORT=1883
    ```

3. Start the bridge.

    ```bash
    cd examples/python
    python mqtt_bridge.py
    ```

    **Result:** The bridge prints one line for each message:

    ```text
    Connected to the broker (Success). Subscribing to edgepulse/devices/+/telemetry
    ```

4. Publish a test message. This example uses the Python client.

    ```python
    import json
    import paho.mqtt.client as mqtt

    client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2)
    client.connect("localhost", 1883)
    client.loop_start()
    reading = {"temperature_c": 74.3, "vibration_mm_s": 6.1, "pressure_kpa": 411.0}
    client.publish("edgepulse/devices/dev_1005/telemetry", json.dumps(reading), qos=1).wait_for_publish()
    client.loop_stop()
    ```

    **Result:** The bridge prints:

    ```text
    forwarded: dev_1005
    ```

5. Check for the new critical alert.

    ```bash
    curl "http://localhost:8000/api/v1/alerts?device_id=dev_1005&severity=critical" \
      -H "Authorization: Bearer $TOKEN"
    ```

## Result

The response lists the new alert. Your `id` and `raised_at` values differ.

```json
{
  "items": [
    {
      "id": "alt_5004",
      "device_id": "dev_1005",
      "severity": "critical",
      "state": "open",
      "message": "Vibration 6.1 mm/s exceeds the 5.0 mm/s limit.",
      "raised_at": "2026-11-21T12:15:53.739964Z",
      "acknowledged_at": null,
      "acknowledged_by": null
    }
  ],
  "total": 1
}
```

!!! note "Test record"
    This output comes from a test on 2026-11-21 with a local broker and the demo API v1.2.0.
