---
name: aoc-fetch
description: Retrieves and verifies official Advent of Code puzzle requirements and personalized input using cached artifacts and authorized authentication.
---


# Puzzle Retrieval
Load `references/authentication.md`, `references/retrieval.md` and `references/part-availability.md` as relevant. Resolve edition/day and official release schedule. Use deterministic `scripts/fetch-puzzle.py` (pending implementation). Verify cached artifacts before network access. Retrieve official requirements and exact input bytes; preserve existing valid input. Persist puzzle.md and fetch.json under daily run. Return status, paths, fingerprints, provenance, available parts and next action. Do not submit answers, poll locked parts, access other solutions or invent requirements. Missing utility or external prerequisite is a blocker. Solver owns run.md, not retrieval metadata. No autonomous infrastructure edits or publication.
