---
topic_type: concept
---

# About alerts

An alert is a notice that EdgePulse raises when a device needs attention.

Alerts help you find the devices that need action first. Each alert has a severity and a state.

## How an alert is raised

EdgePulse raises an alert automatically when a device reports vibration above 5.0 mm/s. An alert can also be raised for another reason, for example when a device stops reporting.

## Alert life cycle

An alert starts as **open**. When an operator selects **Acknowledge**, the alert becomes **acknowledged**. The dashboard records who acknowledged it. A second acknowledge attempt on the same alert is rejected.

![State diagram. An alert starts as open, either raised automatically by a reading with vibration above 5.0 mm/s or raised for another reason. When an operator selects Acknowledge, the alert becomes acknowledged. A second acknowledge attempt on an alert is rejected.](../assets/diagrams/exports/alert-lifecycle.png)

*Figure 1. The life cycle of an alert.*

## Related topics

- [Alert severity levels](alert-severity-reference.md)
- [Respond to an alert](respond-to-alert-task.md)
