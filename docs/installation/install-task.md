---
topic_type: task
---

# Install the demo API

Get the source code and install the dependencies in a virtual environment.

A virtual environment keeps the packages of the demo API separate from other Python projects.

## Prerequisites

- Your computer meets the [installation requirements](requirements-reference.md).

## Steps

1. Get the source code.

    ```bash
    git clone https://github.com/rpattanaik04/edgepulse-docs.git
    cd edgepulse-docs/api-demo
    ```

    Alternatively, download the repository as a ZIP file from GitHub, unpack it, and open the `api-demo` folder.

2. Create a virtual environment.

    ```bash
    python -m venv .venv
    ```

3. Activate it.

    | Shell | Command |
    |---|---|
    | Linux and macOS | `source .venv/bin/activate` |
    | Windows Command Prompt | `.venv\Scripts\activate` |
    | Windows PowerShell | `.venv\Scripts\Activate.ps1` |

4. Install the dependencies.

    ```bash
    pip install -r requirements.txt
    ```

## Result

The dependencies are installed in the `.venv` folder.
