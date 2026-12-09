---
topic_type: reference
---

# Topic types and structure

Every topic is a task, a concept or a reference. Each type has a fixed structure.

Write one topic for one purpose. Do not mix types in one file.

## Topic types

| Type | Answers | Contains | Examples |
|---|---|---|---|
| Task | How | Procedures: steps, sub-steps and the result | Register a device |
| Concept | Why | Overviews, feature information and introductions | About alerts |
| Reference | What | Facts and specific details: tables, notes, warnings, cautions, guidelines, recommendations, restrictions, prerequisites and troubleshooting | Alert severity levels |

## Task structure

1. Title, as an imperative phrase.
2. Short description, one sentence.
3. Purpose or context.
4. Prerequisites (optional).
5. Steps. Images, tables, information notes and step results sit inside the step.
6. Result (optional).

## Concept and reference structure

1. Title.
2. Short description.
3. Purpose or context.
4. Topic details.

## Wrapper topics

Each guide has a wrapper topic, `index.md`. It is a reference topic with a title, a short description, a context paragraph and a table that lists every topic in the guide with its type.

## File names and front matter

- Name each file in lowercase with hyphens and a type suffix: `alerts-concept.md`, `register-device-task.md`, `alert-severity-reference.md`.
- Start each file with front matter that states the type:

    ```markdown
    ---
    topic_type: task
    ---
    ```

- Do not add a header block for audience, document type, version or last update to a topic. State the version in the context paragraph when it matters.
