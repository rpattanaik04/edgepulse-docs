---
topic_type: task
---

# Validate from the command line

Check that the files follow the DITA rules with `xmllint`.

`xmllint` needs the catalog that ships with DITA-OT to find the DITA rules.

## Prerequisites

- `xmllint` is installed.
- You meet the [DITA sample requirements](requirements-reference.md).

## Steps

1. In the `dita/` folder, run:

    ```bash
    XML_CATALOG_FILES=/path/to/dita-ot-4.4.2/catalog-dita.xml \
      xmllint --noout --valid --nonet topics/alerts-concept.dita
    ```

2. Repeat the command for each file.

## Result

No output means the file is valid.
