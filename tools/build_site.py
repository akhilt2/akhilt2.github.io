"""Build Hugo in an isolated temporary directory; validate then sync only generated files.

Run HUGO_BIN=/path/to/hugo python3 tools/build_site.py. The live Pages source
stays branch-root; no hosting permission or system installation is required.
"""
from pathlib import Path
import os
import shutil
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parents[1]
hugo = os.environ.get("HUGO_BIN") or shutil.which("hugo")
if not hugo:
    sys.exit("Set HUGO_BIN to the verified Hugo executable (v0.144.2 recommended).")

with tempfile.TemporaryDirectory(prefix="akhil-portfolio-build-") as output:
    out = Path(output)
    subprocess.run([hugo, "--source", str(ROOT / "site"), "--destination", output, "--minify", "--noBuildLock"], check=True)
    subprocess.run([sys.executable, str(ROOT / "tools" / "check_site.py"), output], check=True)
    generated = sorted(f for f in out.rglob("*") if f.is_file())
    valid_roots = {"index.html", "404.html", "style.css", "portfolio.js", "robots.txt", "sitemap.xml", "about", "projects", "research", "writing", "assets"}
    for file in generated:
        relative = file.relative_to(out)
        if relative.parts[0] not in valid_roots or file.is_symlink():
            sys.exit(f"Unexpected generated path: {relative}")
        dest = ROOT / relative
        if dest.is_symlink() or (dest.exists() and not dest.is_file()):
            sys.exit(f"Unsafe destination: {relative}")
        if ROOT not in dest.resolve().parents:
            sys.exit(f"Path outside repository: {relative}")
    # Copy only files generated in this build, preserving unrelated routes/files.
    for file in generated:
        destination = ROOT / file.relative_to(out)
        destination.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(file, destination)
    print(f"Copied {len(generated)} validated website files to the Pages root.")
subprocess.run([sys.executable, str(ROOT / "tools" / "check_site.py")], check=True)
