---
topic_type: reference
---

# MQTT message format

The bridge accepts one JSON object per message on a fixed topic.

Devices must follow this format for the bridge to forward their readings.

## Payload

Publish one JSON object per message to the topic of the device. All three fields are required.

```json
{"temperature_c": 74.3, "vibration_mm_s": 6.1, "pressure_kpa": 411.0}
```

## Topic

The topic filter is `edgepulse/devices/+/telemetry`. The `+` matches one device ID.
