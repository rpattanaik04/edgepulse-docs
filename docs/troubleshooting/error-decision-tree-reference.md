---
topic_type: reference
---

# Find the cause of an API error

This decision tree maps an error response to its fix.

Start at the status code of the failed request.

## Decision tree

![Decision tree for API error responses by status code and error code](../assets/diagrams/exports/troubleshooting-tree.png)

*Figure 1. Decision tree for error responses.*

## No response

If the request returns no response at all, check the URL and the port, and confirm that the server runs. On the free Render host, the first request after 15 minutes of idle time takes about one minute.
