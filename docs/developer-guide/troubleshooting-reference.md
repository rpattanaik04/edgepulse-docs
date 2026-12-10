---
topic_type: reference
---

# Troubleshooting the examples

This topic lists common problems when you run the examples.

Find the symptom in the table.

## Problems and solutions

| Problem | Cause | Solution |
|---|---|---|
| `ModuleNotFoundError: No module named 'edgepulse_client'` | You ran the script from another folder. | Run it from `examples/python`. |
| `ModuleNotFoundError: No module named 'requests'` | The package is not installed. | Run `pip install requests`. |
| `ConnectionError` or `ECONNREFUSED` | The API is not running, or the address is wrong. | Start the API. Set `EDGEPULSE_URL` if you use another address. |
| `EdgePulseError: 401 invalid_credentials` | The credentials do not match the server. | Set `EDGEPULSE_CLIENT_ID` and `EDGEPULSE_CLIENT_SECRET`. |
| `EdgePulseError: 404 device_not_found` | The device ID does not exist. | List devices and use an existing ID. |
| Different output from this guide | The data changed during earlier runs. | Restart the API to reset the data. |
