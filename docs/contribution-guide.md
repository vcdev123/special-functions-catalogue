# Contribution guide

Thank you for helping improve the Special Functions Catalogue. Mathematical correctness and reproducibility take priority over volume.

## Before opening a pull request

1. Read the editorial and verification policies.
2. Check whether the function or identity already exists.
3. Confirm the normalization and conventions against reliable sources.
4. Record exact citations for nontrivial statements.
5. Include hypotheses, parameter restrictions, and exceptional cases.
6. Add or update validation tests where a check can be automated.

## Function entries

Use the schema in `schemas/function-entry.schema.json` and the template in `content/functions/_template.yaml`. Keep one function per file. Prefer plain text or structured mathematical notation that can be rendered consistently; do not make the rendered website the only source of mathematical content.

## Derivations and identities

A derivation should identify its starting assumptions, each nontrivial transformation, and the conclusion. An identity record should include its domain, parameter restrictions, source, and verification status.

## Tests

Tests should be deterministic and should explain what they validate. Numerical checks need tolerances justified by conditioning and precision; avoid arbitrary loose tolerances that conceal errors.

## Pull request checklist

- [ ] Conventions and normalization are explicit.
- [ ] Domains and parameter restrictions are stated.
- [ ] Branch choices and exceptional cases are addressed.
- [ ] Sources support the specific claims made.
- [ ] Derivations distinguish proof from citation or numerical evidence.
- [ ] Automated checks pass, or limitations are explained.
- [ ] No unlicensed third-party text, image, or data has been copied.
- [ ] User-facing notation and rendering have been checked.
