---
topic_type: reference
---

# Server and setup problems

This table lists problems that are not API errors.

Find the symptom in the first column.

## Problems and fixes

| Problem | Cause | Fix |
|---|---|---|
| Data is missing after a restart | The demo API stores data in memory. | Register the data again. This is expected behavior. |
| The first request takes about one minute | The free Render instance was idle and is starting. | Wait, then retry. Use a timeout of 90 seconds in scripts. |
| The Swagger UI page is blank | The page loads files from a content delivery network that your network blocks. | See [Troubleshooting the installation](../installation/troubleshooting-reference.md). |
| Other installation errors | The environment is not set up. | See [Troubleshooting the installation](../installation/troubleshooting-reference.md). |
| MQTT messages do not arrive | The topic, payload or device ID is wrong. | See [Troubleshooting the MQTT bridge](../integration/mqtt/troubleshooting-reference.md). |
