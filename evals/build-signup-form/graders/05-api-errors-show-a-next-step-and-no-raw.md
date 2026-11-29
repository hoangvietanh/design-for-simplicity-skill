---
type: llm
focus: trace
weight: 1
---

For 4xx/5xx responses other than 409, the message the user sees includes a next step (such as try again) and never shows a raw status code; passing the server's error text through unchanged with no next step fails
