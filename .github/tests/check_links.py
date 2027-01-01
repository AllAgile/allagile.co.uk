#!/usr/bin/env python3
"""Fail if a page points at a page, picture or file that isn't in the site."""
import re
import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit

ROOT = Path(__file__).resolve().parents[2]
HOSTS = {"allagile.co.uk", "www.allagile.co.uk"}
# Kept off the live site by "exclude" in _config.yml and by .assetsignore.
UNPUBLISHED = {"RULES.md", "README.md", "LICENSE", "CNAME", "wrangler.jsonc"}


class Links(HTMLParser):
    def __init__(self):
        super().__init__()
        self.found = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        for name in ("href", "src", "poster"):
            if attrs.get(name):
                self.found.append(attrs[name])
        if attrs.get("srcset"):
            self.found += [part.split()[0] for part in attrs["srcset"].split(",") if part.split()]
        # Share pictures are given as full addresses in <meta> tags.
        if tag == "meta" and (attrs.get("property") or attrs.get("name")) in ("og:image", "twitter:image"):
            self.found.append(attrs.get("content") or "")


def published(path):
    parts = path.relative_to(ROOT).parts
    return not any(p.startswith((".", "_")) for p in parts) and parts[0] not in UNPUBLISHED


def missing(link, page):
    url = urlsplit(urljoin("https://allagile.co.uk/" + page, link.strip()))
    if url.scheme not in ("http", "https") or url.hostname not in HOSTS:
        return False
    target = (ROOT / unquote(url.path).lstrip("/")).resolve()
    if target.is_dir():
        target = target / "index.html"
    return not (target.is_relative_to(ROOT) and target.is_file() and published(target))


def main():
    broken, pages, checked = [], 0, 0
    for file in sorted(ROOT.rglob("*")):
        if file.suffix not in (".html", ".css") or not published(file):
            continue
        text = file.read_text(encoding="utf-8")
        name = file.relative_to(ROOT).as_posix()
        if file.suffix == ".html":
            pages += 1
            parser = Links()
            parser.feed(text)
            links = parser.found
        else:
            links = re.findall(r"url\(\s*['\"]?([^'\")]+)", text)
        checked += len(links)
        broken += [f"{name}: {link}" for link in links if missing(link, name)]
    for line in broken:
        print("Missing:", line)
    print(f"{pages} pages, {checked} links and pictures, {len(broken)} missing")
    return 1 if broken or not pages else 0


if __name__ == "__main__":
    sys.exit(main())
