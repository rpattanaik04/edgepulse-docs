"""Print the guides and their topic pages, in reading order, as JSON.

Each guide has a wrapper topic (index.md) with a table that lists its topics.
Used by scripts/build_pdfs.js.
"""

import json
import re
from pathlib import Path

DOCS = Path(__file__).resolve().parent.parent / "docs"

# (PDF file name, folder that holds the wrapper topic, topic folder if different)
GUIDES = [
    ("01-product-overview", "overview", "overview"),
    ("02-quick-start", "quick-start", "quick-start"),
    ("03-installation-guide", "installation", "installation"),
    ("04-dashboard-user-guide", "user-guide", "user-guide"),
    ("05-administrator-guide", "admin-guide", "admin-guide"),
    ("06-api-authentication-guide", "api/authentication", "api/authentication"),
    ("07-api-reference", "api/reference.md", None),
    ("08-developer-guide", "developer-guide", "developer-guide"),
    ("09-mqtt-integration-guide", "integration/mqtt", "integration/mqtt"),
    ("10-troubleshooting-guide", "troubleshooting", "troubleshooting"),
    ("11-faq", "help-center/faq.md", None),
    ("12-glossary", "help-center/glossary.md", None),
    ("13-release-notes", "release-notes/index.md", None),
    ("14-upgrade-guide-1.1-to-1.2", "migration/upgrade-1.1-to-1.2", "migration/upgrade-1.1-to-1.2"),
    ("15-dita-sample-guide", "dita-sample", "dita-sample"),
    ("16-contribution-guide", "contributing/index.md", "contributing"),
    ("17-docs-as-code-pipeline", "contributing/pipeline", "contributing/pipeline"),
    ("18-style-guide", "contributing/style-guide", "contributing/style-guide"),
]


def page_url(md_path: str) -> str:
    """Convert docs-relative Markdown path to the folder of its built HTML page."""
    p = md_path[:-3]
    return p[: -len("/index")] if p.endswith("/index") else ("" if p == "index" else p)


result = []
for pdf, where, topics in GUIDES:
    if where.endswith(".md"):
        files = [where]
        if topics:  # wrapper plus topics listed in its table
            text = (DOCS / where).read_text(encoding="utf-8")
            folder = topics
            files += [f"{folder}/{m}" for m in re.findall(r"^\| \[[^\]]+\]\(([^)]+\.md)\) \|", text, re.M)]
    else:
        wrapper = f"{where}/index.md"
        text = (DOCS / wrapper).read_text(encoding="utf-8")
        files = [wrapper] + [f"{topics}/{m}" for m in re.findall(r"^\| \[[^\]]+\]\(([^)]+\.md)\) \|", text, re.M)]
    for f in files:
        assert (DOCS / f).exists(), f
    result.append({"pdf": pdf, "pages": [page_url(f) for f in files]})

print(json.dumps(result))
