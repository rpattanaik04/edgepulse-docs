---
topic_type: task
---

# Acknowledge the alert

Acknowledge the critical alert that you raised.

Acknowledging an alert records that someone reviewed it.

## Prerequisites

- You raised an alert. See [Raise an alert](raise-alert-task.md).
- You are signed in to the dashboard. See [Sign in to the dashboard](sign-in-dashboard-task.md).

## Steps

1. In the dashboard, select **Refresh**.
2. In the **Alerts** table, find the new critical alert for `dev_1001`. Its message is "Vibration 6.4 mm/s exceeds the 5.0 mm/s limit."
3. Select **Acknowledge** in that row.

    **Result:** A green message confirms the acknowledgement.

## Result

The alert state changes to `acknowledged`, and the **Open alerts** counter decreases by one.

![Dashboard after an alert was acknowledged: a green confirmation message, updated counters, and the alert shown as acknowledged by demo-client.](../assets/screenshots/dashboard-alert-acknowledged.png)

*Figure 1. The dashboard after an alert is acknowledged. The screenshot shows alert `alt_5001`.*
