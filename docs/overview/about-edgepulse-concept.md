---
topic_type: concept
---

# About EdgePulse

EdgePulse is a monitoring platform for industrial equipment.

It collects sensor readings from devices at your site, stores them in the cloud, raises alerts when readings go outside safe limits, and exposes everything through a REST API. Use EdgePulse to:

- Know which devices are online, offline or under maintenance.
- Review temperature, vibration and pressure readings for each device.
- Receive an alert when a reading exceeds its limit, and record who acknowledged it.
- Connect EdgePulse data to your own systems through the API.

## How EdgePulse works

Sensors connect to an EdgePulse gateway at your site. The gateway reads data over MQTT, OPC UA or Modbus and sends it to the cloud platform. The platform stores each reading, checks it against alert rules, and makes the data available through the REST API.

![System context diagram showing sensors and a gateway at the industrial site, the EdgePulse cloud platform with ingestion service, alert engine, data store and REST API, and operators and integrators connecting over HTTPS with a bearer token.](../assets/diagrams/exports/system-context.png)

*Figure 1. EdgePulse system context.*

## Capabilities

- **Device management.** Register, update and remove devices.
- **Telemetry.** Submit readings and retrieve recent history, newest first.
- **Alerting.** Critical alerts are raised automatically when vibration exceeds 5.0 mm/s.
- **Acknowledgement.** Record who acknowledged an alert and when.
- **Filtering and paging.** Filter devices by status or site and page through results.
- **Consistent errors.** Every error uses the same JSON structure, so applications can handle failures predictably.

## Related topics

- [EdgePulse terms and statuses](key-terms-reference.md)
- [Quick start](../quick-start/index.md)
- [Dashboard user guide](../user-guide/index.md)
- [API reference](../api/reference.md)
