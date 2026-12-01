# Special Functions Catalogue

An open, research-oriented reference for special functions and their mathematical structure.

The catalogue aims to provide carefully normalized definitions, derivations, domains of validity, analytic properties, identities, asymptotics, numerical methods, applications, and traceable references. Its ambition is breadth and depth; quality claims will be earned through documented coverage, independent review, and reproducible verification—not asserted in advance.

## Project status

**Foundation stage.** The repository currently establishes the editorial and technical framework. Mathematical entries are not considered authoritative merely because they appear in the catalogue. Each result must state its conventions and conditions and, where feasible, include a verification path.

The existing public website is being treated as a prototype pending source migration and systematic mathematical audit. Do not assume that every formula or interactive plot on the prototype has been independently validated.

## Repository map

- `apps/website/` — user-facing web application.
- `content/functions/` — individual function entries.
- `content/families/` — family-level guides and classification.
- `content/references/` — bibliographic records and source metadata.
- `mathematics/identities/` — reusable identity records.
- `mathematics/derivations/` — proofs and derivations.
- `mathematics/verification/` — symbolic and numerical checks.
- `schemas/` — machine-readable content contracts.
- `tests/` — automated validation and regression tests.
- `docs/` — editorial, mathematical, and contribution policies.

## A mathematical entry should answer

1. What exactly is being defined, with which normalization and parameter conventions?
2. Where is the definition valid, and how are singularities, branches, and continuation handled?
3. Which differential, difference, or functional equations characterize it?
4. Which series, integral, generating-function, or contour representations are available, with convergence conditions?
5. Which recurrences, transformations, connection formulas, and asymptotic expansions hold, and under what hypotheses?
6. What are the orthogonality, completeness, spectral, zero, and integral-transform properties, where applicable?
7. Which numerical algorithms are stable, and what error or conditioning information is known?
8. Which sources support each nontrivial claim, and how can key results be checked?

## Contributing

Read [the editorial policy](docs/editorial-policy.md), [the contribution guide](docs/contribution-guide.md), and [the verification policy](docs/verification-policy.md) before submitting mathematical content.

## Licensing

No blanket content or code license has been selected yet. See [LICENSING.md](LICENSING.md). Third-party text, formulas, datasets, and images must not be copied into this repository unless their reuse terms permit it.

## Citation

Citation metadata is maintained in [CITATION.cff](CITATION.cff). Cite a specific release or commit when referring to catalogue content.
