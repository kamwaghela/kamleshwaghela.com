"""Convert the canvas artboards (.dc.html) into static pages for the Astro site.

Usage: python dc_to_site.py <canvas_project_dir> <repo_dir>
Writes src/designs/{home,projects,postcode-lookup,now,about}.html, which the Astro pages import raw.
"""
import re
import sys
from datetime import date
from pathlib import Path

canvas = Path(sys.argv[1])
repo = Path(sys.argv[2])
out = repo / "src" / "designs"
out.mkdir(parents=True, exist_ok=True)

LINKS = [
    ('href="Main.dc.html#', 'href="/#'),
    ('href="Main.dc.html"', 'href="/"'),
    ('href="CaseStudy.dc.html"', 'href="/projects/postcode-lookup/"'),
    ('href="Now.dc.html"', 'href="/now/"'),
    ('href="About.dc.html"', 'href="/about/"'),
    ('href="Projects.dc.html"', 'href="/projects/"'),
    ('href="#work"', 'href="/#work"'),
    ('href="#projects"', 'href="/#projects"'),
]

HEAD_EXTRA = (
    '<meta name="description" content="{desc}">\n'
    '<link rel="icon" href="/favicon.svg" type="image/svg+xml">\n'
    '<link rel="preconnect" href="https://fonts.googleapis.com">\n'
    '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
)


# Tablets get the full desktop layout, scaled to fit the screen. Phones, desktops and an iPad
# app window narrower than 700px keep the normal responsive behaviour.
VIEWPORT = '<meta name="viewport" content="width=device-width, initial-scale=1">'
TABLET = (
    "<style>html{-webkit-text-size-adjust:100%;text-size-adjust:100%}</style>\n"
    "<script>\n"
    "(function () {\n"
    "  var full = 1240, m = document.querySelector('meta[name=viewport]');\n"
    "  if (!m || !(navigator.maxTouchPoints > 1) || Math.min(screen.width, screen.height) < 700) return;\n"
    "  function fit() {\n"
    "    var w = window.innerWidth;\n"
    "    if (w >= 700 && w < full) m.setAttribute('content', 'width=' + full);\n"
    "  }\n"
    "  fit();\n"
    "  window.addEventListener('orientationchange', function () {\n"
    "    m.setAttribute('content', 'width=device-width, initial-scale=1');\n"
    "    setTimeout(fit, 150);\n"
    "  });\n"
    "})();\n"
    "</script>"
)


def convert(name, title, desc, extra_script=""):
    t = (canvas / name).read_text(encoding="utf-8")
    t = t.replace('<script src="./support.js"></script>\n', "").replace('<script src="./support.js"></script>', "")
    for tag in ("<x-dc>", "</x-dc>", "<helmet>", "</helmet>"):
        t = t.replace(tag, "")
    # the runtime's script block (props + Component class) is not needed on the static site
    t = re.sub(r'<script type="text/x-dc".*?</script>\s*', "", t, flags=re.S)
    # resolve the design's tweakable values to their defaults
    t = t.replace("{{ink}}", "#1E2433").replace("{{accent}}", "#E8B4B0")
    t = t.replace('ref="{{ setCanvas }}"', 'id="mini"')
    t = t.replace('src="profile.jpg"', 'src="/profile.jpg"')
    t = t.replace('onClick="{{ reveal }}"', 'id="reveal"').replace("{{ tapeLabel }}", "reveal me")
    # the footer year follows the visitor's clock; the build year shows if scripts are off
    t = t.replace("{{ year }}", f'<span id="year">{date.today().year}</span>')
    t = t.replace(
        "</body>",
        "<script>document.getElementById('year').textContent = new Date().getFullYear();</script>\n</body>",
        1,
    )
    for a, b in LINKS:
        t = t.replace(a, b)
    t = re.sub(r"<title>.*?</title>", f"<title>{title}</title>", t, count=1)
    t = t.replace("</title>", "</title>\n" + HEAD_EXTRA.format(desc=desc), 1)
    if t.count(VIEWPORT) != 1:
        raise SystemExit(f"{name}: expected one viewport tag")
    t = t.replace(VIEWPORT, VIEWPORT + "\n" + TABLET, 1)
    if extra_script:
        t = t.replace("</body>", extra_script + "\n</body>", 1)
    leftovers = re.findall(r"\{\{.*?\}\}", t)
    if leftovers:
        raise SystemExit(f"{name}: unresolved template holes {leftovers}")
    return t


mini = (repo / "hero-animation" / "mini.js").read_text(encoding="utf-8")
home_script = (
    "<script>\n" + mini + "\n"
    "(function () {\n"
    "  var cv = document.getElementById('mini'), btn = document.getElementById('reveal');\n"
    "  if (!cv) return;\n"
    "  var run = heroMini(cv, '/profile.jpg');\n"
    "  if (btn) btn.addEventListener('click', function () { run.play(); btn.textContent = 'replay'; });\n"
    "})();\n"
    "</script>"
)

pages = {
    "home.html": convert(
        "Main.dc.html",
        "Kamlesh Waghela · SDET to AI test engineer",
        "Kamlesh Waghela, an SDET in London with 22 years in testing, learning how AI is built to test it better.",
        home_script,
    ),
    "postcode-lookup.html": convert(
        "CaseStudy.dc.html",
        "Postcode Lookup · Kamlesh Waghela",
        "Case study: Postcode Lookup, a full-stack Python app with 384 tests gating every deploy.",
    ),
    "projects.html": convert(
        "Projects.dc.html",
        "Projects · Kamlesh Waghela",
        "Projects by Kamlesh Waghela: Postcode Lookup and Objectory.",
    ),
    "about.html": convert(
        "About.dc.html",
        "About · Kamlesh Waghela",
        "About Kamlesh Waghela: twenty-two years in software testing, now learning AI engineering to test AI systems better.",
    ),
    "now.html": convert(
        "Now.dc.html",
        "Now · Kamlesh Waghela",
        "What Kamlesh Waghela is working on now.",
    ),
}
for fname, html in pages.items():
    (out / fname).write_text(html, encoding="utf-8")
    print(f"wrote src/designs/{fname} ({len(html):,} chars)")
