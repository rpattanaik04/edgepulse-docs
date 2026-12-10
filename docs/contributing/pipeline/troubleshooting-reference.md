---
topic_type: reference
---

# Troubleshooting the pipeline

This topic lists common pipeline failures and their fixes.

Find the symptom in the table.

## Problems and solutions

| Symptom | Cause | Fix |
|---|---|---|
| The build fails with a warning about a link | A link target does not exist. | Fix the path. Strict mode treats warnings as errors. |
| The listing check fails | A code listing in a guide differs from its example file. | Copy the example file into the guide again. |
| The deploy job does not run | The branch is not `main`, or Pages is not set to GitHub Actions. | Check the branch and the Pages setting. |
| The deploy job fails with a permissions error | Pages is not enabled for the repository. | Complete [Publish for the first time](publish-first-time-task.md). |

## Limitation

!!! warning "Free plan"
    GitHub Pages is available for public repositories on the free plan. A private repository needs a paid plan.
