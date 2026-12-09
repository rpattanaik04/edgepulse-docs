---
topic_type: task
---

# Build the site locally

Preview the documentation on your computer.

The preview reloads when you save a file.

## Prerequisites

- See [Pipeline requirements](requirements-reference.md).

## Steps

1. Create and activate a virtual environment.

    ```bash
    python -m venv .venv
    source .venv/bin/activate
    ```

2. Install the dependencies.

    ```bash
    pip install -r requirements.txt
    ```

3. Start the preview server.

    ```bash
    mkdocs serve
    ```

4. Open `http://127.0.0.1:8000`.

    !!! note "Port conflict"
        The demo API also uses port 8000. Run `mkdocs serve --dev-addr 127.0.0.1:8001` if both run together.

## Result

The site opens in your browser and reloads when you save a file.
