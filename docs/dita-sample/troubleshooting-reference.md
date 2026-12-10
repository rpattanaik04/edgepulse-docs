---
topic_type: reference
---

# Troubleshooting the DITA sample

This topic lists common problems and a known limitation.

Find the symptom in the table.

## Problems and solutions

| Symptom | Cause | Fix |
|---|---|---|
| `DOTJ013E` or `validity error` | An element is in the wrong place. | Compare the element with the DITA 1.3 DTD. Run the `xmllint` command to find the line. |
| `Unable to find a Java runtime` | Java is not installed. | Install Java 17 or later. |
| Keys show as empty text | The map does not reference `keys.ditamap`. | Add the `mapref` element to the map. |

## Known limitation

!!! note
    The `audience` value in a topic `prolog` is metadata. It does not filter content. Filtering uses the `audience` attribute on an element, as the sample does for the tip and the post-requisite.

## Related topics

- [Dashboard user guide](../user-guide/index.md)
- [Style guide](../contributing/style-guide/index.md)
