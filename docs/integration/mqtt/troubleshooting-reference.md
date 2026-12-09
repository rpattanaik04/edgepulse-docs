---
topic_type: reference
---

# Troubleshooting the MQTT bridge

This topic lists the bridge messages and common problems.

Find the message or symptom in the table.

## Problems and solutions

| Message or symptom | Cause | Fix |
|---|---|---|
| `skipped: unexpected topic ...` | The topic does not match the filter. | Publish to `edgepulse/devices/<device_id>/telemetry`. |
| `skipped: invalid payload ...` | The payload is not JSON, or a field is missing. | Send all three fields as a JSON object. |
| `rejected: device_not_found ...` | The device ID is not registered. | Register the device first. See [Register a device](../../admin-guide/register-device-task.md). |
| `rejected: validation_error ...` | A value is outside the allowed range. | Check the ranges in the [API reference](../../api/reference.md). |
| `ConnectionRefusedError` | The broker is not running or the address is wrong. | Start the broker and check `MQTT_HOST` and `MQTT_PORT`. |
| The first request is slow | A free-tier host is waking up. | Wait about one minute and retry. |
