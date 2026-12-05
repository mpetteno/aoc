# Authentication

Use valid cache without accessing credentials. For authorized retrieval, the helper uses the AoC session cookie. Identity-provider credentials belong to the operator. Optional ignored metadata in `config/session.local.json` may describe the credential store and known expiry or validation times. Missing metadata alone is fine. Confirm session validity from the official response when retrieval needs auth.

For `AUTH_REQUIRED`, `AUTH_INVALID`, `AUTH_RENEWAL_REQUIRED` or `CREDENTIAL_STORE_UNAVAILABLE`, suspend without charging transient retries. Ask the operator to renew or restore the authorized credential source privately, then resume. Skip browser login, credential-store access by the agent, and manual substitution for the pending helper. Keep credentials out of arguments, URLs, prompts and reports.
