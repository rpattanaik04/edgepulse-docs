---
topic_type: reference
---

# Troubleshooting the upgrade

This topic lists common problems after the upgrade.

Find the symptom in the table.

## Problems and solutions

| Symptom | Cause | Fix |
|---|---|---|
| `KeyError: 'detail'` | The client still reads the 1.1 format. | Complete step 3 in [Update your client for 1.2](update-client-task.md). |
| An error shows `None` for the code | The code reads the wrong field. | Read `error["code"]`, not `code`. |
