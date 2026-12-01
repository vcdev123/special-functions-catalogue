# Editorial policy

## 1. Scope and standard

The Special Functions Catalogue is a mathematical reference, not a formula scrapbook. Entries should be useful to readers who need precise definitions, hypotheses, derivations, and computational guidance.

Coverage is not a substitute for correctness. A short, carefully qualified statement is preferable to a broad but unverified claim.

## 2. Conventions are mandatory

Every entry must identify, as relevant:

- notation and parameter ordering;
- normalization and phase conventions;
- independent and dependent variables;
- domains and parameter restrictions;
- branch choices, cuts, and continuation conventions;
- sign conventions for differential operators and spectral parameters;
- assumptions behind limiting, interchange, and transformation steps.

When multiple conventions are common, state the convention used and give a conversion to other major conventions where practical.

## 3. Claim-level sourcing

Nontrivial formulas, historical claims, and numerical-method recommendations need traceable sources. Prefer primary literature, authoritative handbooks, peer-reviewed papers, and established specialist references. Cite exact sections, equation numbers, theorem numbers, page ranges, or stable identifiers where available.

A bibliography entry alone does not prove that every displayed formula is supported by that source. Associate references with the claims they support.

## 4. Required mathematical content

A mature entry should cover applicable items from this list:

- definition and normalization;
- defining ODE, PDE, recurrence, or functional equation;
- local series and convergence;
- integral, contour, and generating-function representations;
- analytic continuation, singularities, poles, cuts, and branch points;
- asymptotic expansions, including domains and error terms;
- recurrences, derivatives, parameter shifts, and transformations;
- orthogonality, weights, completeness, and boundary conditions;
- zeros, extrema, Wronskians, and connection formulas;
- integral transforms and relations to other function families;
- numerical evaluation, stability, conditioning, and error control;
- applications and worked examples.

Mark inapplicable sections rather than filling them with irrelevant material.

## 5. Proof and derivation quality

Distinguish among:
- a proof supplied in the entry;
- a derivation sketched with omitted routine steps;
- a result cited from a source;
- a conjecture or computational observation.

State hypotheses before using a theorem. Do not suppress exceptional parameter values or singular cases. Explain any division by a parameter or function that may vanish.

## 6. Numerical claims

Numerical plots and sample values are not proofs. Document algorithms, precision, truncation, branch selection, and known failure regions. Tests should include limiting cases, recurrence residuals, differential-equation residuals, and independent cross-checks where feasible.

## 7. Editorial status

Suggested statuses:

- `draft`: incomplete and not reviewed;
- `review-needed`: content assembled, mathematical review pending;
- `verified`: required checks passed and sources audited;
- `deprecated`: retained for history but superseded or known to be unsuitable.

A status must never imply more verification than was actually performed. Record reviewer, date, scope, and limitations for a verification decision.

## 8. Corrections

Corrections should identify the affected statement, explain the issue, supply a source or derivation, and note downstream consequences. Preserve a clear history through version control; do not silently rewrite a disputed result.
