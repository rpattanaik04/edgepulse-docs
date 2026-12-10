---
topic_type: task
---

# Raise an alert

Send a reading with vibration above the limit so that EdgePulse raises a critical alert.

The platform raises a critical alert automatically when a reading has vibration above 5.0 mm/s.

## Prerequisites

- You have a token in the `TOKEN` variable. See [Call the API](call-api-task.md).

## Steps

1. Send a reading for `dev_1001`.

    ```bash
    curl -X POST http://localhost:8000/api/v1/devices/dev_1001/telemetry \
      -H "Authorization: Bearer $TOKEN" \
      -H "Content-Type: application/json" \
      -d '{"temperature_c": 78.2, "vibration_mm_s": 6.4, "pressure_kpa": 421.0}'
    ```

## Result

The API returns the stored reading. The timestamp differs.

```json
{"temperature_c":78.2,"vibration_mm_s":6.4,"pressure_kpa":421.0,"timestamp":"2026-11-20T05:48:34.576915Z","device_id":"dev_1001"}
```
