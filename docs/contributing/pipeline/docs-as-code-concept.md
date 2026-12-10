---
topic_type: concept
---

# About Docs-as-Code

Docs-as-Code means that documentation is managed with the same tools as software: plain-text files, version control and automated builds.

This approach gives the documentation reviews, history and automatic quality checks.

## Key concepts

- **Source files.** Markdown topic files in `docs/`. Diagram sources are in `docs/assets/diagrams/source/`.
- **Static site generator.** MkDocs with the Material theme turns the Markdown files into a website.
- **Continuous integration (CI).** GitHub Actions runs checks on every pull request and every push to `main`.
- **Strict build.** A build mode that fails on any warning, such as a broken link.

## The pipeline

![Pipeline from Markdown edit to GitHub Pages](../../assets/diagrams/exports/docs-pipeline.png)

*Figure 1. The documentation pipeline.*

The workflow file is `.github/workflows/docs.yml`. It runs three checks and then deploys. See [Pipeline checks](pipeline-checks-reference.md).
