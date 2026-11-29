---
tags: [skill-creator]
max_turns: 20
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash]
---

I'm launching Morning Brief, a daily email digest. Can you make me a signup page? One file, signup.html, with the form and the JS that POSTs JSON to /api/signup. The API returns 201 on success, 409 if the email is already subscribed, and 4xx/5xx with {"error": "..."} otherwise.
