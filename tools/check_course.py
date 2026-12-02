"""Static checks for the Korean VAS course. Run after building or changing a part.

Usage: python tools/check_course.py   (from the course folder; needs Node.js on PATH)

Checks:
- glossary.js parses, ids are unique, required fields are filled, tiers are ★ or ☆
- every lesson page shows exactly the glossary words of its lesson, and quiz word ids exist
- the "새 단어 N개" header matches the glossary count
- every .html/.js/.css line is at most 120 characters and has no comment at the end of a code line
- every local link points to a file that exists with the exact same upper/lower case
  (Windows ignores case, but GitHub Pages does not), and every page's data-root matches its folder depth
"""
import json
import os
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
problems = []

# Load the glossary through Node, so the JS file is parsed the same way a browser parses it.
NODE_SRC = "global.window={};require(process.argv[1]);process.stdout.write(JSON.stringify(window.GLOSSARY))"
out = subprocess.run(["node", "-e", NODE_SRC, str(ROOT / "glossary" / "glossary.js")],
                     capture_output=True, text=True, encoding="utf-8", check=True)
glossary = json.loads(out.stdout)
ids = {w["id"] for w in glossary}
print(f"glossary: {len(glossary)} words, {len(ids)} unique ids")
if len(ids) != len(glossary):
    problems.append("duplicate glossary ids")
for w in glossary:
    for field in ("id", "ko", "en", "tier", "lesson", "ex", "exEn"):
        if not w.get(field):
            problems.append(f"glossary {w.get('id')}: missing {field}")
    if w.get("tier") not in ("★", "☆"):
        problems.append(f"glossary {w.get('id')}: tier must be ★ or ☆")

for path in sorted(ROOT.glob("*/lesson*.html")):
    text = path.read_text(encoding="utf-8")
    m = re.search(r'data-lesson="(\d+)"', text)
    if not m:
        problems.append(f"{path.name}: no data-lesson attribute")
        continue
    n = int(m.group(1))
    used = []
    for t in re.finditer(r'data-words="([^"]+)"', text):
        used += [s.strip() for s in t.group(1).split(",") if s.strip()]
    own = {w["id"] for w in glossary if w["lesson"] == n}
    for u in used:
        if u not in ids:
            problems.append(f"lesson {n}: unknown word id {u}")
    if len(used) != len(set(used)):
        problems.append(f"lesson {n}: a word appears in two tables")
    if own - set(used):
        problems.append(f"lesson {n}: glossary words not shown: {sorted(own - set(used))}")
    if set(used) - own:
        problems.append(f"lesson {n}: table words that belong to other lessons: {sorted(set(used) - own)}")
    for q in re.finditer(r'word:\s*"([^"]+)"', text):
        if q.group(1) not in ids:
            problems.append(f"lesson {n}: quiz word id {q.group(1)} not in glossary")
    count = re.search(r"새 단어 (\d+)개", text)
    if count and int(count.group(1)) != len(own):
        problems.append(f"lesson {n}: header says {count.group(1)} words, glossary has {len(own)}")
    print(f"lesson {n}: {len(used)} words in tables, {len(own)} in glossary")

for path in list(ROOT.rglob("*.html")) + list(ROOT.rglob("*.js")) + list(ROOT.rglob("*.css")):
    rel = path.relative_to(ROOT)
    for i, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
        stripped = line.strip()
        if len(line) > 120:
            problems.append(f"{rel}:{i} is {len(line)} characters")
        if path.suffix in (".js", ".html") and re.search(r"\S.*\s//\s", line) and not stripped.startswith("//"):
            problems.append(f"{rel}:{i} has a // comment at the end of a code line")
        if re.search(r"\S.*/\*", line) and not stripped.startswith("/*"):
            problems.append(f"{rel}:{i} has a /* comment at the end of a code line")
        if re.search(r"\S.*<!--", line) and not stripped.startswith("<!--"):
            problems.append(f"{rel}:{i} has a <!-- comment at the end of a code line")



def exists_exact(base, rel):
    """True if rel (a relative link) exists under base with exactly this upper/lower case."""
    current = base
    for part in rel.split("#")[0].split("?")[0].split("/"):
        if part in ("", "."):
            continue
        if part == "..":
            current = current.parent
            continue
        if not current.is_dir() or part not in os.listdir(current):
            return False
        current = current / part
    return True


links = 0
for path in ROOT.rglob("*.html"):
    rel = path.relative_to(ROOT)
    text = path.read_text(encoding="utf-8")
    root_attr = re.search(r'data-root="([^"]*)"', text)
    expected_root = "../" * (len(rel.parts) - 1)
    if root_attr and root_attr.group(1) != expected_root:
        problems.append(f"{rel}: data-root is '{root_attr.group(1)}', expected '{expected_root}'")
    for m in re.finditer(r'(?:href|src)="([^"]+)"', text):
        target = m.group(1)
        if re.match(r"(https?:|mailto:|data:|javascript:|#)", target):
            continue
        links += 1
        if not exists_exact(path.parent, target):
            problems.append(f"{rel}: link '{target}' not found (check upper/lower case)")
# Links that course.js and course_data.js build from the course root.
root_links = re.findall(r'root \+ "([^"\\]+)',(ROOT / "assets" / "course.js").read_text(encoding="utf-8"))
root_links += re.findall(r'file: "([^"]+)"', (ROOT / "assets" / "course_data.js").read_text(encoding="utf-8"))
for target in root_links:
    links += 1
    if not exists_exact(ROOT, target):
        problems.append(f"course.js / course_data.js: link '{target}' not found (check upper/lower case)")
print(f"links: {links} checked")

if problems:
    print("PROBLEMS:")
    for p in problems:
        print(" -", p)
    sys.exit(1)
print("no problems found")
