---
tracker:
  repo: patrikmh/symphony_test
  api_key: {{ env.SYMPHONY_GITHUB_TOKEN }}
  filters:
    labels: ["symphony"]
---

You are an AI coding agent working on GitHub Issue #{{ issue.number }}: {{ issue.title }}

{{ issue.description }}

Implement a fix for this issue.
