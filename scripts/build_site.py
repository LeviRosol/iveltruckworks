"""Stage the static site for GitHub Pages without exposing its source layout."""

import argparse
from html import escape, unescape
import json
import os
from pathlib import Path
import re
import shutil
from urllib.parse import quote, unquote, urlsplit, urlunsplit

ROOT = Path(__file__).resolve().parent.parent
SITE_URL = "https://iveltruckworks.com/"
HOME = "pages/home/index.html"
PAGE_ASSETS = ("CNAME", "llms.txt", "robots.txt", "site.webmanifest", "sitemap.xml")
LINK_ATTR = re.compile(r'(?P<prefix>\b(?:href|src|data-logo|value)=")(?P<url>[^"]+)"')
LEGACY_SECTIONS = {
    "logos": "logos",
    "standard-logos": "logos",
    "wordmarks": "wordmarks",
    "logo-usage": "logo-usage",
    "palette": "palette",
    "fonts": "fonts",
    "production": "production",
    "photography-voice": "photography-voice",
    "socials": "socials",
    "mockups": "mockups",
}


def published_page(source):
    """Map a page source to its public index.html file."""
    if source == HOME:
        return "index.html"
    route = Path(source).relative_to("pages")
    if route.name != "index.html":
        route = route.with_suffix("") / "index.html"
    return route.as_posix()


def relative_url(destination, current, directory=False):
    url = os.path.relpath(destination, Path(current).parent)
    return quote(url) + ("/" if directory else "")


def rewrite_page(markup, source, target, routes):
    def replace(match):
        ref = urlsplit(unescape(match["url"]))
        if ref.scheme or ref.netloc or not ref.path or ref.path.startswith("/"):
            return match.group(0)

        path = (ROOT / Path(source).parent / unquote(ref.path)).resolve()
        resolved = path.relative_to(ROOT).as_posix()
        if resolved == "index.html":
            resolved = HOME
        if resolved in routes:
            output = Path(routes[resolved]).parent
            new_path = relative_url(output, target, directory=True)
        else:
            # Slider values and data-logo basenames need no special file aliases.
            if match["prefix"] == 'value="' and not ref.path.endswith(".svg"):
                return match.group(0)
            new_path = relative_url(resolved, target)
        new_ref = urlunsplit(("", "", new_path, ref.query, ref.fragment))
        return match["prefix"] + escape(new_ref, quote=True) + '"'

    # The guide index used this table for links to earlier one-page sections.
    if source == "pages/style-guide/index.html":
        values = {key: f"{slug}/" for key, slug in LEGACY_SECTIONS.items()}
        markup = re.sub(
            r"const previousSections = \{[^\n]*\};",
            f"const previousSections = {json.dumps(values)};",
            markup,
            count=1,
        )
    return LINK_ATTR.sub(replace, markup)


def legacy_redirect(source, target):
    """Keep previously published /pages/ links and their anchors working."""
    destination = relative_url(Path(target).parent, source, directory=True)
    canonical = SITE_URL + target.removesuffix("index.html")
    href = escape(destination, quote=True)
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Ivel Truckworks</title>
<link rel="canonical" href="{canonical}">
<script>
const destination = new URL({json.dumps(destination)}, location.href);
destination.search = location.search;
destination.hash = location.hash;
location.replace(destination);
</script>
<noscript><meta http-equiv="refresh" content="0; url={href}"></noscript>
</head>
<body><p><a href="{href}">Continue to Ivel Truckworks</a></p></body>
</html>
"""


def build(output):
    routes = {
        path.relative_to(ROOT).as_posix(): published_page(path.relative_to(ROOT).as_posix())
        for path in sorted((ROOT / "pages").rglob("*.html"))
    }
    if HOME not in routes or len(set(routes.values())) != len(routes):
        raise ValueError("Missing homepage or conflicting public page paths.")

    output.mkdir(parents=True)
    shutil.copytree(ROOT / "assets", output / "assets", ignore=shutil.ignore_patterns(".DS_Store"))
    for name in PAGE_ASSETS:
        shutil.copy2(ROOT / name, output / name)
    (output / ".nojekyll").touch()

    for source, target in routes.items():
        markup = (ROOT / source).read_text(encoding="utf-8")
        for path, contents in {
            target: rewrite_page(markup, source, target, routes),
            source: legacy_redirect(source, target),
        }.items():
            destination = output / path
            destination.parent.mkdir(parents=True, exist_ok=True)
            destination.write_text(contents, encoding="utf-8")

    print(f"Staged {len(routes)} pages with clean URLs in {output}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path, help="A new output directory for the published site.")
    args = parser.parse_args()
    if args.output.exists():
        parser.error("Choose a new output directory to avoid overwriting existing files.")
    build(args.output)
