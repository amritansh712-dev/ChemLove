#!/usr/bin/env python3
"""
Embeds Google Fonts as base64 data URIs into chemlove1.html
and writes the result to ChemLoveApp/www/index.html
"""

import urllib.request
import base64
import os
import sys

SRC_HTML = os.path.join("..", "chemlove1.html")
OUT_HTML = os.path.join("ChemLoveApp", "www", "index.html")

FONTS = [
    {"url": "https://fonts.gstatic.com/s/dmsans/v17/rP2tp2ywxg089UriI5-g4vlH9VoD8CmcqZG40F9JadbnoEwAopxhTg.ttf", "weight": 400, "family": "DM Sans"},
    {"url": "https://fonts.gstatic.com/s/dmsans/v17/rP2tp2ywxg089UriI5-g4vlH9VoD8CmcqZG40F9JadbnoEwAkJxhTg.ttf", "weight": 500, "family": "DM Sans"},
    {"url": "https://fonts.gstatic.com/s/dmsans/v17/rP2tp2ywxg089UriI5-g4vlH9VoD8CmcqZG40F9JadbnoEwAfJthTg.ttf", "weight": 600, "family": "DM Sans"},
    {"url": "https://fonts.gstatic.com/s/dmsans/v17/rP2tp2ywxg089UriI5-g4vlH9VoD8CmcqZG40F9JadbnoEwARZthTg.ttf", "weight": 700, "family": "DM Sans"},
    {"url": "https://fonts.gstatic.com/s/dmsans/v17/rP2tp2ywxg089UriI5-g4vlH9VoD8CmcqZG40F9JadbnoEwAIpthTg.ttf", "weight": 800, "family": "DM Sans"},
    {"url": "https://fonts.gstatic.com/s/jetbrainsmono/v24/tDbY2o-flEEny0FZhsfKu5WU4zr3E_BX0PnT8RD8-qxjPQ.ttf", "weight": 500, "family": "JetBrains Mono"},
    {"url": "https://fonts.gstatic.com/s/jetbrainsmono/v24/tDbY2o-flEEny0FZhsfKu5WU4zr3E_BX0PnT8RD8L6tjPQ.ttf", "weight": 700, "family": "JetBrains Mono"},
]

def download_font_b64(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req) as resp:
        data = resp.read()
    return base64.b64encode(data).decode("utf-8"), len(data)

print("Downloading Google Fonts...")
font_css_parts = []
for f in FONTS:
    print(f"  {f['family']} w{f['weight']} ...", end="", flush=True)
    b64, size = download_font_b64(f["url"])
    css = (
        f"@font-face{{"
        f"font-family:'{f['family']}';"
        f"font-style:normal;"
        f"font-weight:{f['weight']};"
        f"font-display:swap;"
        f"src:url(data:font/truetype;base64,{b64}) format('truetype');}}"
    )
    font_css_parts.append(css)
    print(f" OK ({size//1024}KB)")

embedded_style = "<style>\n" + "\n".join(font_css_parts) + "\n</style>"

print("\nReading source HTML...")
with open(SRC_HTML, "r", encoding="utf-8") as fh:
    html = fh.read()

# Replace the Google Fonts <link> tag
OLD_LINK = '<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;700&display=swap" rel="stylesheet"/>'
if OLD_LINK not in html:
    print("WARNING: Google Fonts link not found exactly. Searching looser...")
    import re
    html = re.sub(r'<link[^>]+fonts\.googleapis\.com[^>]+/?>', embedded_style, html)
else:
    html = html.replace(OLD_LINK, embedded_style)
    print("  Replaced Google Fonts link with embedded CSS.")

# Ensure CSP meta for Cordova (insert after <meta charset>)
cordova_meta = (
    '\n<meta http-equiv="Content-Security-Policy" '
    'content="default-src \'self\' data: gap:; style-src \'self\' \'unsafe-inline\'; '
    'script-src \'self\' \'unsafe-inline\' \'unsafe-eval\';"/>'
    '\n<meta name="format-detection" content="telephone=no"/>'
)
html = html.replace('<meta charset="UTF-8"/>', '<meta charset="UTF-8"/>' + cordova_meta, 1)

# Ensure output directory exists
os.makedirs(os.path.dirname(OUT_HTML), exist_ok=True)

print(f"\nWriting offline HTML to: {OUT_HTML}")
with open(OUT_HTML, "w", encoding="utf-8") as fh:
    fh.write(html)

size_mb = os.path.getsize(OUT_HTML) / (1024 * 1024)
print(f"Done! File size: {size_mb:.2f} MB")
print("\nAll fonts embedded. File is now fully offline-ready for Cordova/APK.")
