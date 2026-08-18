---
name: Expo package freshness
description: Replit package firewall behavior when Expo SDK patch releases are newer than the workspace freshness window.
---

When an Expo SDK patch is reported as the expected version but the package firewall rejects it because it was published after the minimum-release window, keep the currently installed compatible version and do not bypass the freshness guard.

**Why:** The mobile workflow can remain healthy on the existing scaffold patch, while forcing a just-published package introduces unnecessary dependency risk.

**How to apply:** Treat the warning as a maintenance follow-up once the package becomes mature; prioritize a running Expo workflow and a clean type check.