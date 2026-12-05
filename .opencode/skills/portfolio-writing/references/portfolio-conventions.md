# Portfolio Conventions

## Repository and Content
Sibling `../portfolio/`; all agents and state in AoC repository. Inspect existing conventions and relevant examples. Content root `content/projects/personal/aoc/`; project `_index.md`, edition `YEAR/_index.md`, daily `YEAR/dayN/index.md`. Preserve page bundles. Create edition index only if absent; no historical/unrelated edits. Use templates/portfolio/day.md and edition.md when present. Preserve TOML metadata and actual publication dates; no invented dates/technology. Daily title Day N, type aoc, layout day, year/day and params aocTitle/solutionFileName. Edition type aoc, layout edition, language/languageURL/year params. Include accurate AI experiment disclosure for new editions. Preserve historical context.

## Writing and Layout
Native Hugo Markdown for ordinary and detailed articles; original descriptions of actual approaches for both parts, no complete puzzle statements. Reuse `{{< aocSolver year="YEAR" day="DAY" >}}` once per day. Inspect `layouts/_shortcodes/aocSolver.html` and `layouts/aoc/{edition,list,single}.html`; no layout/theme/config/deployment edits. Use BRIEF by default, DETAILED when meaningful educational insight, INTERACTIVE when visualization helps; difficulty alone insufficient. Writer records rationale and asks Solver for genuinely unresolved editorial decisions.

## Quarto Configuration
Existing `_quarto.yml` uses Hugo project rendering qmd files; inspect config/_default/hugo.toml. Proposed daily bundle `quarto/visualization/index.qmd` with generated index.md and index_files ignored. This embedding arrangement is not verified: test actual Hugo leaf bundle rendering before relying on it. Use quarto-visualization skill when available. Track source and necessary source assets, not generated files. No manual editing generated output.

## Rendering Environment
CI is authoritative: Hugo Extended 0.166.0, Quarto 1.10.18, Python 3.13, requirements.txt/venv, optional Node install when lockfile exists. Local observed Hugo 0.170.0 differs; verify compatibility. Use existing tools/dependencies; no new dependencies without authorization.

## Validation
From portfolio root activate venv, targeted `quarto render path/to/index.qmd` where applicable, full `quarto render` for Quarto changes, then `HUGO_ENVIRONMENT=production TZ=Europe/Rome hugo --gc --minify --baseURL "https://mpetteno.github.io/portfolio/"`. Inspect rendered page metadata, part descriptions, shortcode, links/assets, interaction, mobile/dark/accessibility and reduced motion where relevant. Distinguish successful build from visual verification; report missing capabilities. `hugo server` for local inspection. No invented success.

## Generated Files and Deployment
Exclude public/, resources/, hugo_stats.json, .quarto/, generated Quarto Markdown/index_files and *.quarto_ipynb from manifest according to repository ignore conventions. Existing GitHub Pages workflow renders Quarto then builds Hugo on main pushes; Writer and Reviewer do not trigger deployment. Preserve global configuration and report infrastructure limitations to Solver.
