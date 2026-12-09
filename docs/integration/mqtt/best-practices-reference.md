---
topic_type: reference
---

# MQTT best practices and limitations

These recommendations and limits apply to the bridge.

The bridge is a sample. Review the limits before you adapt it.

## Recommendations

- Use QoS 1 so that the broker retries a message that was not delivered.
- Run the bridge as a service that restarts after a failure.
- Use a broker with authentication and TLS in production. The sample uses neither.
- Keep one topic per device. Do not put several devices in one message.

## Limitations

!!! warning "Limitations of the sample"
    The bridge does not buffer messages. If the API is unreachable, the reading is lost. It also has no TLS or broker login.

## Related topics

- [Developer guide](../../developer-guide/index.md)
- [API reference](../../api/reference.md)
- [Troubleshooting guide](../../troubleshooting/index.md)
