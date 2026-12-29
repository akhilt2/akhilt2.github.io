# Akhil T — Personal portfolio

An original Hugo implementation adapted from genuine Google Stitch-generated desktop, archive, case-study, dark-theme and mobile design references. It uses a flat editorial reading layout with a sticky identity rail, numbered work entries, research, technical notes and real case studies. All project descriptions, research credits and links are the verified portfolio content, not placeholder text from the design generator. It links to public sources. The design uses true white and true black canvases, hairline rules, restrained blue and gold accents and editorial typography; the featured panels visualize verified project artifacts rather than invented project images.

## Source and deployed files

Edit the content, templates and CSS/JS in `site/`. The root-level HTML, CSS, JavaScript and generated route directories are the **built website**, kept in Git because GitHub Pages already publishes this branch's root. There is no build-time dependency on the hosting service and no external runtime CDN. The local Newsreader, Inter and JetBrains Mono Latin font subsets are distributed under SIL Open Font License 1.1; their license notices are in `site/static/assets/fonts/`. `.nojekyll` remains enabled.

## Build and preview

Use [Hugo](https://gohugo.io/installation/linux/) v0.144.2 (the version used for this build), obtained from its [official release](https://github.com/gohugoio/hugo/releases/tag/v0.144.2). Verify the published release checksum before running its executable. An extended edition is not required.

```sh
HUGO_BIN=/path/to/hugo python3 tools/build_site.py
python3 tools/check_site.py
node --check portfolio.js
python3 -m http.server 8000 --bind 127.0.0.1
```

Open <http://127.0.0.1:8000/>. The build script generates into a temporary directory, validates local routes and anchor links, then copies only approved generated files into the branch root. It does not delete unrelated files. Do not edit the generated HTML directly; change the corresponding source and regenerate.

All public content works without JavaScript. Project filtering and search, persistent theme preferences, copy-link buttons, contextual menu closing and reading progress are progressive enhancements. No account credentials, analytics, scraped personal details or backend guestbook are included. The RISC-V detail page includes a small screenshot of the original public [project documentation pipeline architecture](https://akhilt2.github.io/RISC-V/#5-pipeline-architecture) (conceptual schematic, not a measured timing trace), with a full-size link.
