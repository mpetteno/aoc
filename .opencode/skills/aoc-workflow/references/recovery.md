# Recovery and retries

Track counters in the run across resumes. Use these limits for the daily workflow.

| Operation | Limit |
| --- | --- |
| Transient retrieval | 3 total attempts |
| Implementation corrections | 3 corrections |
| Engineering review corrections | 3 corrections |
| Portfolio writing corrections | 3 corrections |
| Editorial review corrections | 3 corrections |
| Final validation corrections | 2 corrections |
| Malformed delegation | 2 total attempts |

Final validation corrections also count against the relevant correction budget. Share counters across nested operations. A human-authorized revision may reset applicable counters with a recorded reason.

Suspend for locked or unreleased requirements, auth failures, rate limits, missing tooling or permissions, conflicts, blocked review or a human decision. Such suspensions do not use transient retries. Suspend until the operator can resolve the prerequisite. Fail on exhaustion or an unrecoverable error.

Record the interrupted stage, sanitized reason, counters, last valid checkpoint, evidence and next action. Preserve valid work. Reconcile interrupted operations before attempting them again. If checkpoint writes are denied, report the blocker and last verified state in the response.
