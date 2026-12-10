---
topic_type: task
---

# Run the checks locally

Run the same checks as the pipeline before you open a pull request.

Running them locally finds problems before the pipeline does.

## Prerequisites

- You installed the dependencies. See [Build the site locally](build-site-locally-task.md).

## Steps

1. Run the commands:

    ```bash
    (cd api-demo && pip install -r requirements.txt && python -m pytest -q)
    python scripts/check_examples_in_docs.py
    mkdocs build --strict
    ```

## Result

All tests pass, every listing reports `ok`, and the build finishes with no warnings.
