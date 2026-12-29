# Akhil T — Engineering & research

A dependency-free personal portfolio served by GitHub Pages. The projects and research descriptions cite their public repositories, reports and conference listings. The timing report excerpt distinguishes a design constraint from achieved setup timing; the video example contains input field names and supported styles, not a fabricated generated caption.

## Preview and validate

Run `python3 -m http.server 8000 --bind 127.0.0.1` in this directory and open <http://127.0.0.1:8000/>. No build step is required.

- `python3 tools/check_site.py`: document integrity, section and case-study anchors, local assets, filters and labels
- `node --check portfolio.js`: JavaScript syntax
- Browser checks: project filter and search, empty-state reset, case-study deep links, keyboard navigation, compact screens, system/preferred theme, reduced motion, and no-script readability.

All case study content and links work without JavaScript through native disclosure controls. JavaScript enhances the project search/filter, theme selection, direct linked cases, and contextual navigation. No analytics, third-party fonts, model services or external runtime dependencies are embedded.

## Deployment

GitHub Pages can serve this directory from the root of its configured source branch. `.nojekyll` keeps the site static. Verify the live site after publication instead of inferring deployment from a local commit or push alone.
