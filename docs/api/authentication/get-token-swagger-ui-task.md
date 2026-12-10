---
topic_type: task
---

# Get a token in Swagger UI

Get a token and authorize the interactive API documentation.

Swagger UI lets you try every endpoint in the browser. It needs a token for all endpoints except the health check.

## Prerequisites

- The server is running. See the [quick start](../../quick-start/index.md).

## Steps

1. Open <http://localhost:8000/docs>.
2. Expand **POST /api/v1/auth/token** and select **Try it out**.
3. Select **Execute**. The request body already contains the demo credentials.
4. In **Response body**, copy the `access_token` value.

    ![The POST /api/v1/auth/token operation in Swagger UI after Execute, with the 200 response body showing the token fields. The token value is masked.](../../assets/screenshots/swagger-ui-token-response.png)

    *Figure 1. A token request in Swagger UI. The token is masked in this screenshot.*

5. Select **Authorize** at the top of the page.
6. Paste the token into **Value**, and select **Authorize**.

    **Result:** The dialog shows **Authorized**, and the token value appears as asterisks. Select **Close**.

    ![The Available authorizations dialog in Swagger UI, showing Authorized and the token value as asterisks.](../../assets/screenshots/swagger-ui-authorized.png)

    *Figure 2. Swagger UI after authorization.*

7. Expand any other operation, such as **GET /api/v1/devices**, select **Try it out**, and select **Execute**.

## Result

The request succeeds. The generated `curl` command in Swagger UI includes your token.

![The GET /api/v1/devices operation in Swagger UI after Execute, with a 200 response that lists two devices. The token in the curl command is masked.](../../assets/screenshots/swagger-ui-list-devices.png)

*Figure 3. An authorized request in Swagger UI.*
