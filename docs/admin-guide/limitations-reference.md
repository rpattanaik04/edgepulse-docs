---
topic_type: reference
---

# Limitations of the demo installation

This topic lists what the demo installation cannot do.

Check these limits before you rely on the installation for anything beyond a demonstration.

## Limitations

| Limitation | Effect |
|---|---|
| Data is held in memory | A restart removes new devices, readings and alert changes. |
| One credential pair | You cannot create users, roles or per-user audit trails. The acknowledgement records the client ID. |
| No rate limiting | The API does not limit how often clients call it. |
| No HTTPS | Traffic is not encrypted unless a proxy or host adds HTTPS. |
| Fixed token lifetime and alert limit | You cannot change them without editing the source code. |

!!! note "Free hosting"
    On Render's free tier, a service sleeps after 15 minutes without traffic. The first request after that can take about one minute, and the data resets when the service restarts. See the [Render documentation](https://render.com/docs/free).
