---
topic_type: concept
---

# About the DITA sample

The sample shows the same product content written in DITA 1.3, an XML standard for structured, reusable technical documentation.

It covers alerts in EdgePulse: one concept, one reference and two task topics.

## What the sample demonstrates

- **Topic types.** Concept, task and reference topics, each with the correct DITA structure.
- **Keys (`keydef`, `keyref`).** The product name, version and vibration limit are defined once in `keys.ditamap`.
- **Content reuse (`conref`).** Two notes are written once in `reusable-content.dita` and reused in other topics.
- **Relationship table (`reltable`).** The map generates "Related" links by topic type.
- **Conditional filtering.** Content marked `audience="administrator"` is removed in the operator edition.
- **Metadata.** Each topic has `author` and `critdates` in its prolog.
- **Accessibility.** The image has alt text.

## View the published output

- [Full edition](output/full/index.html)
- [Operator edition](output/operator/index.html) (administrator-only content removed)
