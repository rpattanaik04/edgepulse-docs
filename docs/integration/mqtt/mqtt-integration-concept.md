---
topic_type: concept
---

# About the MQTT integration

A bridge script forwards MQTT messages to the EdgePulse REST API.

Many industrial devices publish readings over MQTT, a lightweight messaging protocol. The EdgePulse API accepts readings over REST only, so the bridge connects the two.

## Key concepts

- **Broker.** A server that receives MQTT messages and delivers them to subscribers.
- **Topic.** The address of a message. The bridge uses `edgepulse/devices/<device_id>/telemetry`.
- **Subscriber.** A client that receives messages from topics. The bridge is a subscriber.

## Data flow

The bridge subscribes to the topic filter, reads each message and posts the reading to the API.

!!! note "Data flow"
    Device → MQTT broker → bridge → EdgePulse REST API → alert rule.
