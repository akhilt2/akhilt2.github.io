# Akhil T · Engineering portfolio

A static, GitHub Pages-ready site with no build step, external fonts, analytics, or client-side framework. The featured work spans RISC-V processor design, applied AI and research.

## Preview

Run `python3 -m http.server 8000 --bind 127.0.0.1` in the project directory and open <http://127.0.0.1:8000/>.

## Structure

- `index.html`: page content, case notes, publication sources and navigation
- `style.css`: responsive layout, typography, color, focus indicators and print styles
- `portfolio.js`: progressive enhancement for project filtering; all projects are visible without JavaScript
- `assets/`: original, local schematic illustrations and monogram
- `tools/check_site.py`: offline structural, link-target and asset checks

Run `python3 tools/check_site.py` to verify the local source. Browser checks should also cover keyboard navigation, filtering, design notes, narrow viewports and no-script fallback. The research figures are conceptual illustrations, not experimental results. Do not infer hardware timing closure from the pipeline illustration.

## Hosting

The document root is this directory. GitHub Pages can serve it directly from the root of the configured source branch; `.nojekyll` skips Jekyll processing. A local commit is not evidence of a successful publish.
