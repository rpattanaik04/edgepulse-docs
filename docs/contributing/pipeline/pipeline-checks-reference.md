---
topic_type: reference
---

# Pipeline checks

This table lists the steps of the workflow and what each one proves.

The workflow file is `.github/workflows/docs.yml`.

## Workflow jobs

| Step | Command | What it proves |
|---|---|---|
| API tests | `python -m pytest -q` in `api-demo/` | The demo API behaves as documented. |
| Listing check | `python scripts/check_examples_in_docs.py` | Each code listing in the guides is identical to its tested file in `examples/`. |
| Strict build | `mkdocs build --strict` | The site builds with no broken links or missing files. |
| Deploy | `actions/deploy-pages` | The site is published. This step runs only on `main`. |
