# Verification policy

Verification is claim-specific. A function entry may contain both verified and unverified material; the status must reflect the scope actually checked.

## Verification layers

1. **Source audit** — confirm that references exist and support the stated result, including conventions and hypotheses.
2. **Symbolic verification** — differentiate, substitute, simplify, or compare series coefficients where a computer algebra system can help.
3. **Numerical verification** — compare independent representations or algorithms at representative admissible parameter values and precision levels.
4. **Structural checks** — test recurrences, differential equations, symmetry, limiting cases, normalization, and orthogonality where applicable.
5. **Independent review** — have a reviewer inspect the mathematics and the verification evidence.

## What tests can and cannot establish

A finite set of symbolic or numerical tests cannot prove a general identity. Tests are evidence against implementation and transcription errors, not replacements for proof or authoritative sourcing.

## Required test record

For each nontrivial automated check, record:
- the claim being checked;
- assumptions and parameter sample;
- method and software/version where relevant;
- precision and tolerance;
- expected failure modes;
- result and date.

## Status threshold

Use `verified` only when the entry's defined verification scope is complete, sources have been audited, and the reviewer and date are recorded. Otherwise use `draft` or `review-needed`.
