# Project continuity

## W02 — Unified workshop restoration (2026-12-31)
Production implementation: c2a40fb8f6448db3913314b9c230a52d6562fcf4. Three release files independently matched the tested branch: index.html, release.json, sw.js. Browser verification run 52986163870 passed launcher link count, worker activation, current-version check, storage sentinel persistence, offline launcher and online retry. Existing Model Rendering R03a and Voice A02 paths unchanged; four legacy tools link to their original Sprite Factory Pages locations. No studio code or durable storage changed. Launcher-only worker; individual tools retain existing network requirements. Temporary test workflow remains on verify/workshop-w02 only.

Pending: confirm hosted Pages release and all six actual destinations; physical iPad installed-app acceptance, repeated version transitions, actual project persistence. No Pages push workflow was returned for the production merge at the time of inspection. Do not equate source merge with hosted deployment. Preserve existing project data; do not uninstall or clear website data to refresh.

Next: verify hosted W02, ask operator to open all six tools and exercise Check for Updates. Governing foundation remains docs/project-foundation.md.
