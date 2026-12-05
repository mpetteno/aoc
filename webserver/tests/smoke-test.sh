#!/usr/bin/env bash

set -euo pipefail

YEAR="$1"
DAY="$2"
PART="$3"
INPUT="$(printf '%b' "$4")"
EXPECTED="$5"

PAYLOAD=$(jq -n \
    --arg year "$YEAR" \
    --arg day "$DAY" \
    --arg part "$PART" \
    --arg input "$INPUT" \
    '{
        year: $year,
        day: $day,
        part: $part,
        input_file: $input
    }')

RESPONSE=$(curl -fsS \
    --retry 10 \
    --retry-connrefused \
    --retry-delay 1 \
    --max-time 30 \
    -X POST http://localhost:10000/solve \
    -H "Content-Type: application/json" \
    -d "$PAYLOAD")

echo "$RESPONSE" | jq .

ACTUAL=$(echo "$RESPONSE" |
    jq -er '.output' |
    awk 'NF {line=$0} END {print line}')

if [[ "$ACTUAL" != "$EXPECTED" ]]; then
    echo "Smoke test failed: $YEAR day $DAY part $PART"
    echo "Expected: $EXPECTED"
    echo "Actual:   $ACTUAL"
    exit 1
fi

echo "Smoke test passed: $YEAR day $DAY part $PART"
