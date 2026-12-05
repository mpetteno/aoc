# Retrieval and cache

Resolve release from the official edition schedule in America/New_York. Read the selected run's `puzzle.md` and `fetch.json`, and the input path from the edition/language profile. Verify identity, official source, provenance, SHA-256 hashes and that the cached requirements cover the available parts. An existing input file alone does not establish provenance. Keep it byte-for-byte, and suspend if its contents conflict with metadata.

When the cache cannot establish the required artifacts, use the authorized helper if implemented. The planned repository-root entry point is `python3 scripts/fetch-puzzle.py --year YEAR --day DAY`. The planned `--status` option is local only. Planned `--refresh-puzzle` refreshes requirements while preserving input. Report a missing helper as a prerequisite. Leave network and credential access to the authorized helper.

## Helper contract

Use official Advent of Code HTTPS puzzle and input endpoints with an identifiable User-Agent, finite timeouts and rate limits. Verify the origin and response content. Reject login or error pages. Preserve exact input bytes. Write sanitized metadata atomically and store a concise requirements summary with necessary examples and constraints in local `puzzle.md`. Keep puzzle text and personalized input out of public artifacts.

`fetch.json` schema version 1 records year, day, title, puzzle and input URLs, available parts and input/puzzle paths, SHA-256, retrieval timestamps and provenance/status. Return status, paths, available parts and next action in JSON. Distinguish success (including locked Part 2), invalid arguments, unreleased/unavailable requirements, authentication, transient/rate-limited request, invalid response, local conflict and unexpected failure.
