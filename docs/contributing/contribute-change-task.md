---
topic_type: task
---

# Contribute a change

Propose a change to the documentation or the demo API.

Changes go through a branch and a pull request.

## Prerequisites

- You meet the [contribution requirements](contribution-requirements-reference.md).

## Steps

1. Create a branch from `main`. Use a clear name, such as `docs/fix-token-example`.

    ```bash
    git checkout -b docs/fix-token-example
    ```

2. Make your change. Follow the [Documentation style guide](style-guide/index.md).
3. Preview the site with `mkdocs serve`.
4. Run the checks. See [Run the checks locally](pipeline/run-checks-locally-task.md).
5. Commit with a short message in the imperative mood, for example "Fix token lifetime in the quick start".
6. Push the branch and open a pull request. Describe what changed and why.
7. Respond to review comments.

## Result

The pull request merges after the checks pass and a reviewer approves.
