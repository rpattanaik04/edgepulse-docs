---
topic_type: reference
---

# Headings and procedures

These rules cover headings and numbered steps.

Apply them to every topic.

## Headings

- Use sentence case: "Create an access token", not "Create An Access Token".
- Use one level-1 heading per page.
- Do not skip heading levels.
- Start task titles with a verb. Start concept titles with "About" and a noun.

## Procedures

- Use a numbered list. Give one action per step.
- Start each step with a verb.
- State the result after the step when it is not obvious.
- Use no more than 10 steps. Split longer tasks into separate tasks.
- Put a precondition in the prerequisites, not inside a step.

## Example

1. Send a `POST` request to `/api/v1/auth/token` with your client credentials.
2. Copy the `access_token` value from the response.

    **Result:** The response status is `200 OK`.
