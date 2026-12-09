---
topic_type: task
---

# Register a device

Add a device to EdgePulse so that it can send readings and raise alerts.

A new device starts with the status **offline**. It becomes **online** when it sends its first reading.

## Prerequisites

- You are signed in to the dashboard.

## Steps

1. Select **Add device**.
2. Enter the device details.

    | Field | Rule |
    |---|---|
    | **Name** | 3 to 64 characters. |
    | **Site** | 2 to 64 characters. |
    | **Protocol** | MQTT, OPCUA or MODBUS. |
    | **Firmware** | The installed version. The default is `1.0.0`. |

3. Select **Register**.

    **Result:** A green message confirms the registration, for example "Registered Chiller Gateway 06 (dev_1006)." The device appears in the **Devices** table with the status **offline**.

    ![Dashboard after a device was registered, with a green confirmation message and the new device in the table.](../assets/screenshots/dashboard-device-registered.png)

    *Figure 1. A newly registered device.*

    !!! note
        If a field breaks a rule, a red message in the form lists each field and the problem. The values you typed stay in the form.

    ![The Add device form with a red message that says the name and site are too short.](../assets/screenshots/dashboard-add-device-error.png)

    *Figure 2. A validation message in the Add device form.*
