---
topic_type: reference
---

# EdgePulse terms and statuses

This topic defines the terms, device statuses and alert severities that the EdgePulse documentation uses.

Use it to check the meaning of a term or a value that you see in the dashboard or in an API response.

## Key terms

| Term | Definition |
|---|---|
| **Site** | A physical location, such as a plant, that contains devices. |
| **Device** | A piece of monitored equipment or the gateway attached to it. Each device has an ID, a name, a site, a protocol, a status and a firmware version. |
| **Gateway** | Edge software that reads sensors and forwards readings to the platform. |
| **Telemetry** | A reading sent by a device: temperature (°C), vibration (mm/s) and pressure (kPa). |
| **Alert** | A notice raised when a reading exceeds a limit. An alert is *open* until someone acknowledges it. |
| **Access token** | A short-lived credential that an application sends with each API request. |

## Device status

| Status | Meaning |
|---|---|
| `online` | The device has reported recently. |
| `offline` | The device has not reported, or is newly registered. |
| `maintenance` | An administrator has taken the device out of normal monitoring. |

## Alert severity

| Severity | Typical use |
|---|---|
| `info` | An event that needs no action, such as a firmware update. |
| `warning` | A condition that needs attention, such as a device that stopped reporting. |
| `critical` | A reading beyond a safety limit. Example: vibration above 5.0 mm/s. |

## Related topics

- [Glossary](../help-center/glossary.md)
