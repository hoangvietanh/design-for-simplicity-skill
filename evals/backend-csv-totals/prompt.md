---
tags: [skill-creator]
max_turns: 20
timeout_seconds: 600
allowed_tools: [Read, Glob, Grep, Skill, Write, Edit, Bash]
---

write a python script totals.py that reads orders.csv (columns: order_id, customer, amount) and prints total revenue per customer, highest first, one line per customer like `acme: 1234.50`. it'll run from cron every monday and the output gets pasted into an email to the sales team.

Input files: orders.csv
