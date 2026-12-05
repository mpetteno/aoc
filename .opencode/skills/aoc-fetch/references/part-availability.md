# Part availability

If Part 2 is locked, implement, document and validate Part 1. Record Part 2 as locked and its validation as `NOT_RUN`. Persist the last valid checkpoint and suspend. The operator can unlock Part 2 by submitting Part 1 through Advent of Code when appropriate.

On operator resume, refresh requirements through the authorized helper if the cache still shows Part 2 as locked. Preserve verified input. Stop if requirements remain locked or the helper is unavailable. Once the requirements are available, implement Part 2 and validate both parts. Avoid repeated polling or automatic submissions. Keep local validation separate from official acceptance.
