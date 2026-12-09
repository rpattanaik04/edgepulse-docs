---
topic_type: task
---

# Regenerate the API reference

Rebuild `docs/api/reference.md` from a test run.

The page is generated. It contains the real responses from a test run.

## Steps

1. Start a fresh demo server.
2. Run `python scripts/build_api_reference.py`.
3. Review and commit the changed file.

!!! warning
    Do not edit `reference.md` by hand. Edit `scripts/templates/api-reference.template.md` instead.

## Result

The reference page shows the responses of the new test run.
