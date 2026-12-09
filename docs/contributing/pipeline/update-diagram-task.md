---
topic_type: task
---

# Update a diagram

Edit a Mermaid diagram and export it again.

Both the PNG and the SVG exports are kept in the repository.

## Prerequisites

- The Mermaid CLI (`mmdc`) is installed.

## Steps

1. Edit the `.mmd` file in `docs/assets/diagrams/source/`.
2. Export both formats:

    ```bash
    mmdc -i docs/assets/diagrams/source/NAME.mmd -o docs/assets/diagrams/exports/NAME.png -s 2 -b white
    mmdc -i docs/assets/diagrams/source/NAME.mmd -o docs/assets/diagrams/exports/NAME.svg
    ```

3. Open the PNG file and check that no label overlaps.

## Result

The exported images match the updated source.
