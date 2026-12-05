# Portfolio conventions

## Files and templates

The sibling `../portfolio/` contains public content. Use its `content/projects/personal/aoc/` tree and existing Hugo page bundles. The workflow report belongs in this repository.

- `YEAR/dayN/index.md` uses the [day template](../../../../templates/portfolio/day.md). Fill in date, edition/day, puzzle title and actual solution filename. Describe both approved parts and keep the templated `aocSolver` shortcode once.
- `YEAR/_index.md` uses the [edition template](../../../../templates/portfolio/edition.md) if absent when preparing the first reviewed day. Fill in language, official URL, actual shared solver source link, execution model, build/deployment and testing from independently reviewed facts. Include the edition's accurate AI disclosure. Preserve existing edition indexes and historical page bundles unless explicitly assigned.
- Preserve TOML metadata and known publication dates. For new pages use the operator's date or the repository's established publication-date convention. If the date or necessary technical facts are unresolved, return `DECISION_REQUIRED`. Check that every placeholder was replaced.

## Writing and rendering

Use Hugo Markdown for `BRIEF` coverage by default. Choose `DETAILED` for educational value or `INTERACTIVE` when a visualization explains the approach. Record the rationale. Explain actual algorithms in original prose. Keep full puzzle text and personal input out of public content.

Inspect existing layouts, shortcodes and the portfolio CI workflow for build conventions and versions. Preserve those conventions. Use the production Hugo build in the portfolio repository, then inspect metadata, links, assets and the solver shortcode in the generated page. Distinguish build evidence from visual inspection. Report missing capabilities.

For interactive work inspect the existing Quarto configuration and confirm how Hugo renders the page bundle. The `quarto-visualization` skill and a daily embedding procedure are pending. Request a decision when the assigned interactive delivery depends on them. If using a supported existing Quarto path, run targeted and full Quarto rendering before the Hugo build and verify the interaction, mobile view, dark mode and accessibility where applicable.

Keep generated Hugo and Quarto outputs out of the publication scope according to portfolio ignore conventions. Record only the assigned content/assets and their evidence for independent editorial review.
