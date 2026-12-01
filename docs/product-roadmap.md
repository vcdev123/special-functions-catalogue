# Product and research roadmap

## Product thesis

The Special Functions Catalogue is intended to become a rigorous, navigable, computational reference for special functions. It combines four things that are usually separated:

1. a scholarly reference with explicit conventions and citations;
2. an interactive mathematical laboratory;
3. a computational toolkit with transparent numerical methods;
4. a map of structural connections between functions, equations, transforms, and applications.

The project must not claim to be more comprehensive or more accurate than established references until coverage and verification evidence support that claim.

## Product pillars

### 1. The mathematical library

Every function article should use a shared schema and expose:

- canonical notation, aliases, parameter conventions, and normalization;
- definitions by series, integral, differential/difference equation, or functional relation;
- domains, singularities, poles, branch points, branch cuts, and analytic continuation;
- local series, generating functions, integral and contour representations;
- recurrences, derivative identities, parameter shifts, and transformations;
- orthogonality, completeness, weights, eigenvalues, and boundary conditions where applicable;
- zeros, extrema, asymptotics, connection formulae, and limiting cases;
- numerical algorithms, conditioning, error estimates, and failure regions;
- applications and a bibliography linked to individual claims.

An article is not considered research-complete merely because it contains a definition and one differential equation.

### 2. Interactive exploration

Planned tools, each with explicit assumptions and numerical status:

- real and complex function plotters;
- branch-cut and Riemann-surface explorers;
- zero and pole maps;
- parameter and order explorers;
- asymptotic overlays and error plots;
- recurrence and differential-equation explorers;
- orthogonality and weight-function visualizers;
- integral-transform and convolution explorers;
- special-function identity and limiting-case explorers.

The current browser lab is a first prototype. Its real-valued curves are educational approximations and must not be used as certified numerical results.

### 3. Computation

Build a separate numerical engine rather than allowing UI code to become the source of mathematical truth.

- arbitrary precision and complex arguments;
- branch-aware evaluation and documented conventions;
- stable algorithms selected by parameter and argument region;
- explicit tolerances, precision, and error estimates;
- symbolic differentiation, recurrence manipulation, and identity checking;
- reproducible examples and machine-readable outputs.

A numerical result should expose the method, precision, estimated error, and relevant limitations. A plot must never silently imply arbitrary-precision or complex-plane support.

### 4. Connections graph

Represent relationships as typed, sourced edges, not informal hyperlinks alone:

- special-function family membership;
- differential-equation equivalence and confluent limits;
- parameter limits and degenerations;
- transforms and integral representations;
- orthogonality systems and spectral problems;
- identities and transformations;
- applications in mathematical physics, probability, and analysis.

Every nontrivial edge should carry a source and, where possible, verification status.

## Editorial and verification model

Use four article states: draft, review-needed, verified, and deprecated.

A claim should be independently traceable to a reference. Record the exact edition, chapter/section/equation or page, URL/DOI where available, convention assumptions, and the date checked. Distinguish primary literature, authoritative handbooks, textbooks, and secondary summaries.

Verification should be layered:

1. schema and notation validation;
2. symbolic substitution into defining equations;
3. recurrence and derivative consistency checks;
4. numerical spot checks at regular and difficult parameter values;
5. asymptotic and limiting-case comparisons;
6. independent mathematical review for high-impact claims.

A passed automated test does not prove a theorem. Mark numerical checks and human review separately.

## Delivery sequence

### Phase 0 — Foundation (current)
- static catalogue and search;
- shared function-entry schema;
- editorial, contribution, verification, and licensing policies;
- first real-domain interactive plotting prototype.

### Phase 1 — Credible core reference
- complete a small set of flagship monographs: Gamma, Bessel, Airy, Legendre, Gauss hypergeometric, and Lambert W;
- add claim-level citations and convention tables;
- create a validation harness for equations, recurrences, and numerical spot checks;
- publish article completeness and verification indicators.

### Phase 2 — Mathematical laboratory
- complex-plane plotting with explicit branch conventions;
- roots, poles, branch cuts, parameter sliders, and asymptotic overlays;
- stable numerical backend and reproducible exports;
- compare algorithms against trusted reference values.

### Phase 3 — Coverage expansion
- complete the classical families and the Askey scheme;
- add q-special functions, Heun functions, elliptic/modular functions, integral transforms, and multivariate systems;
- add matrix-valued, multiple, and less-common special functions with clear scope boundaries.

### Phase 4 — Structural knowledge graph
- machine-readable relations and source-backed graph navigation;
- derivation pathways and limiting diagrams;
- search by equation, integral kernel, recurrence, asymptotic form, and application.

### Phase 5 — Research platform
- contributor review workflow;
- versioned articles and corrections;
- reproducible computational notebooks;
- expert editorial board and independent peer review;
- API and downloadable datasets.

## Non-negotiable quality gates

- Never invent a citation, identity, normalization, or numerical guarantee.
- Never collapse distinct conventions into one unlabeled formula.
- Never label an entry verified based only on visual inspection.
- Preserve source provenance and licensing restrictions.
- Keep the website, mathematical content, numerical engine, and tests separate.
- Prefer a smaller number of excellent monographs over hundreds of shallow pages.
- State what is unsupported, including complex arguments, branch choices, and parameter ranges.

## Immediate next milestones

1. Validate the current lab across all six functions, including invalid input and narrow domains.
2. Add a shared numerical contract: supported domain, algorithm, tolerance, and known failure modes.
3. Implement one fully cited Gamma article and one Bessel article before scaling the catalogue.
4. Add a CI check that validates every content file against the schema.
5. Build a test corpus from authoritative published values and identities.
