---
topic_type: task
---

# Build HTML with DITA-OT

Build the full edition and the operator edition of the sample as HTML.

DITA-OT transforms the map and its topics into a website.

## Prerequisites

- You meet the [DITA sample requirements](requirements-reference.md).
- You unzipped DITA-OT.

## Steps

1. Open a terminal in the `dita/` folder of this repository.
2. Run the build:

    ```bash
    /path/to/dita-ot-4.4.2/bin/dita -i edgepulse.ditamap -f html5 -o out --processing-mode=strict
    ```

    !!! note "Windows"
        Use `bin\dita.bat` instead of `bin/dita`.

3. Open `out/index.html` in a browser.
4. To build the operator edition, add `--filter=operator.ditaval` and use a different output folder.

## Result

The browser shows the sample with generated "Related" links. See [DITA sample expected results](expected-results-reference.md).
