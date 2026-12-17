#!/usr/bin/env python3
"""Build the Font Aesthetics exhibition catalogue and responsive poster assets.

Usage (from the repository root):
    python tools/build_site.py

Requires Pillow to regenerate WebP variants; catalogue generation only uses the stdlib.
The site itself is static and never runs this script at browse time.
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DOCS = ROOT / "docs"
POSTERS = DOCS / "assets" / "posters"
WIDTHS = (480, 900)

# Curated, language-specific editorial metadata. Structure (titles, metaphors,
# imagery, prompts) is always extracted from the Markdown source of truth.
WORD_META = {
    "zh": {
        "love": {
            "word": "爱情", "latin": "LOVE", "index": "01", "file": "爱情_字体美学五方案.md",
            "essence": "不是谁覆盖谁，而是在纠缠中诞生第三种形态。",
            "statement": "两个独立的引力场彼此牵引，直到轨迹本身成为字形。爱是相遇，也是两个世界共同写出的新物理。",
            "palette": ["玫瑰金", "银蓝", "樱粉", "夜幕"],
            "colors": ["#e8b39c", "#9db9d9", "#e8a3b0", "#171827"],
            "accent": "#e79a8c", "glow": "#713e5c",
        },
        "happiness": {
            "word": "幸福", "latin": "HAPPINESS", "index": "02", "file": "幸福_字体美学五方案.md",
            "essence": "不是远方的宏大叙事，是日常里透出的那一点光。",
            "statement": "一碗热饭、一束斜阳、一盏为晚归的人亮着的灯。幸福从不喧哗，它只在你低头时发光。",
            "palette": ["暖杏", "珊瑚粉", "蜜金", "夜褐"],
            "colors": ["#f2c48f", "#e89182", "#e6bb65", "#241b24"],
            "accent": "#f1b56b", "glow": "#7e4b2b",
        },
        "desire": {
            "word": "欲望", "latin": "DESIRE", "index": "03", "file": "欲望_字体美学五方案.md",
            "essence": "它先给你看花瓣，再让你忘了刺。",
            "statement": "丝绒、金液、花与屏幕——欲望总是裹着最危险的美。它让人趋近，又让人深陷。",
            "palette": ["丝绒红", "熔金", "霓虹粉", "电光蓝"],
            "colors": ["#9d2d35", "#e0ab52", "#e56baf", "#62bff0"],
            "accent": "#e3ab5d", "glow": "#6e1e2b",
        },
        "struggle": {
            "word": "奋斗", "latin": "STRUGGLE", "index": "04", "file": "奋斗_字体美学五方案.md",
            "essence": "不是不累，是把自己重新锻造一次。",
            "statement": "向上，是掌心磨出的硬度，是竹节顶开岩石的瞬间，是熔炉里还未冷却的字。每一笔都有重量。",
            "palette": ["炽橙", "炉火金", "竹青", "岩石灰"],
            "colors": ["#e25d38", "#e9b14d", "#6f9a52", "#8e9496"],
            "accent": "#ee7a4c", "glow": "#763c22",
        },
        "loneliness": {
            "word": "孤独", "latin": "LONELINESS", "index": "05", "file": "孤独_字体美学五方案.md",
            "essence": "不是一个人，是回应的缺席。",
            "statement": "声音发出去了，却没有抵达；尺度无限大，回应无限小。五个命题把缺席本身画成了字形。",
            "palette": ["夜黑", "象牙白", "冷蓝灰", "微暖橙"],
            "colors": ["#0d1016", "#ede5d6", "#91a7bd", "#d59a6f"],
            "accent": "#a6bbd0", "glow": "#344b61",
        },
    },
    "en": {
        "LOVE": {
            "word": "LOVE", "local": "爱情", "index": "01", "file": "LOVE.md",
            "essence": "Love is not unbroken — it broke, and was joined again with gold.",
            "statement": "One word that glows, cracks, burns and keeps its light. Five propositions for the oldest subject: the letter itself becomes the feeling.",
            "palette": ["Crimson", "Molten gold", "Ink", "Ember"],
            "colors": ["#b7282f", "#e7b95f", "#111115", "#ef5634"],
            "accent": "#f07763", "glow": "#6b1c22",
        },
        "HAPPINESS": {
            "word": "HAPPINESS", "local": "幸福", "index": "02", "file": "HAPPINESS.md",
            "essence": "Happiness is the act of rising — one small step at a time.",
            "statement": "A word that lifts off its own baseline. Warmth, light and a lightness that almost escapes the page.",
            "palette": ["Amber", "Cream", "Pale gold", "Dawn"],
            "colors": ["#e1ad5e", "#efe2ca", "#d6b16f", "#8f5e32"],
            "accent": "#efc27a", "glow": "#8a642d",
        },
        "DESIRE": {
            "word": "DESIRE", "local": "欲望", "index": "03", "file": "DESIRE.md",
            "essence": "Desire is the curve that will not stay in line.",
            "statement": "Elongated like flame, pulled toward its own centre, hollowed out and pressed breathless. Desire is the shape of being drawn beyond yourself.",
            "palette": ["Burgundy", "Copper", "Blood red", "Night"],
            "colors": ["#7e2426", "#d98a54", "#db3b36", "#131013"],
            "accent": "#ec8061", "glow": "#68201f",
        },
        "STRUGGLE": {
            "word": "STRUGGLE", "local": "奋斗", "index": "04", "file": "STRUGGLE.md",
            "essence": "Cracked, but still holding the line.",
            "statement": "Weight against will. Steel slabs, fractured stems and a baseline that refuses to hold — the letter stands anyway.",
            "palette": ["Steel", "Ash", "Rust", "Charcoal"],
            "colors": ["#9da4a8", "#c8c3b8", "#a65f3e", "#1a1c1f"],
            "accent": "#bfc3c0", "glow": "#48515a",
        },
        "LONELINESS": {
            "word": "LONELINESS", "local": "孤独", "index": "05", "file": "LONELINESS.md",
            "essence": "The emptiness is the image.",
            "statement": "A small word in a wide field, a dot cut loose from its letter, a final S left apart. Loneliness is drawn in the space between.",
            "palette": ["Fog white", "Blue-grey", "Slate", "Pale blue"],
            "colors": ["#e9e6df", "#9dafbe", "#4f5c6b", "#b6d0e4"],
            "accent": "#c2d1de", "glow": "#4e6373",
        },
    },
}

# Short display names where source headings are intentionally more literary/long.
SHORT_TITLES = {
    "en": {
        "LOVE": ["The O Is a Living Heart", "Kintsugi", "The Word Burns", "The Word Is a Lighthouse", "The O Is an Eclipse"],
        "HAPPINESS": ["Steps Toward the Sun", "The Ascenders Reach Up", "Light Weight, Barely There", "The Double P, Two Heartbeats", "Sunshine in the Counters"],
        "DESIRE": ["Letters Stretched Like Flame", "The Pull Toward the Center", "The Hollow Counters", "Tight Tracking, No Air", "The S as a River"],
        "STRUGGLE": ["Fractured Letters Under Pressure", "The Sinking Descender", "The T as a Pillar About to Fall", "Two Weights Arguing", "The Baseline Shattered"],
        "LONELINESS": ["A Small Word in a Vast Empty Field", "The Dot of the I, Lost", "The Long Word as a Horizon", "The Counters Closing Down", "One Letter Left Behind"],
    }
}

SHORT_METAPHORS = {
    "en": {
        "LOVE": ["The O itself is a heart", "Broken, then joined with gold", "A fire that does not burn out", "The light in the dark", "A rare, total eclipse"],
        "HAPPINESS": ["Rising, lifting off the baseline", "The word reaching upward", "Lightness, a word that floats", "Joy repeating itself", "Light from inside the letters"],
        "DESIRE": ["The word pulled upward", "Being drawn toward the centre", "The hollow that cannot be filled", "Closeness that suffocates", "The current that carries you"],
        "STRUGGLE": ["Fracture without collapse", "Sinking under its load", "Collapse held back by one degree", "Conflict inside one word", "No ground to stand on"],
        "LONELINESS": ["The emptiness is the image", "A small separate soul, detached", "A road that takes time to travel", "The inside sealed shut", "The one letter left out"],
    }
}

# Poster → scheme mapping. Chinese image paths are extracted from the Markdown itself;
# English files carry a "Poster" row only in LOVE.md, so the rest is explicit here.
EN_POSTERS = {
    "LOVE": {1: "LOVE-heart.png", 2: "LOVE-kintsugi.png", 4: "LOVE-lighthouse.png"},
    "HAPPINESS": {1: "HAPPINESS.png"},
    "DESIRE": {1: "DESIRE.png"},
    "STRUGGLE": {1: "STRUGGLE.png"},
    "LONELINESS": {1: "LONELINESS.png", 2: "LONELINESS-02.jpg"},
}
ZH_KEYS = {"爱情": "love", "幸福": "happiness", "欲望": "desire", "奋斗": "struggle", "孤独": "loneliness"}


def clean_inline(s: str) -> str:
    return s.replace("`", "").replace("**", "").strip()


def parse_schemes(path: Path, lang: str, word: str) -> list[dict]:
    text = path.read_text(encoding="utf-8")
    parts = re.split(r"\n## (?:方案[一二三四五]：|Scheme \d+:\s*)", text)[1:6]
    schemes = []
    for i, part in enumerate(parts, start=1):
        heading = part.split("\n", 1)[0].strip()
        fields = {}
        for key, val in re.findall(r"^\|\s*\*\*(.+?)\*\*\s*\|\s*(.*?)\s*\|$", part, re.M):
            fields[key.strip()] = val.strip()
        prompt_m = re.search(r"```[^\n]*\n(.*?)\n```", part, re.S)
        prompt = prompt_m.group(1).strip() if prompt_m else ""
        if lang == "zh":
            metaphor = fields.get("核心隐喻", "")
            color = fields.get("色彩", "")
            composition = fields.get("构图", "")
            imagery = fields.get("意象阐释", "")
            title = re.sub(r"^方案[一二三四五]：", "", heading).strip()
            full_title = title
            display_title = title
            img_m = re.search(r"!\[[^\]]*\]\(([^)]+)\)", part)
            source_img = img_m.group(1) if img_m else ""
            if source_img.startswith("images/"):
                source_img = "examples/" + source_img
            short_metaphor = clean_inline(metaphor.split("——")[0].strip()).replace("·", " · ")
        else:
            metaphor = clean_inline(fields.get("Core metaphor", ""))
            color = clean_inline(fields.get("Color", ""))
            composition = clean_inline(fields.get("Composition", ""))
            imagery = clean_inline(fields.get("Imagery interpretation", ""))
            full_title = re.sub(r"\s*★\s*Hero Scheme\s*$", "", heading).strip()
            display_title = SHORT_TITLES["en"][word][i - 1]
            poster = fields.get("Poster", "")
            pm = re.search(r"`([^`]+\.png)`", poster)
            source_img = pm.group(1) if pm else ""
            if not source_img and i in EN_POSTERS.get(word, {}):
                source_img = "examples/english/images/" + EN_POSTERS[word][i]
            short_metaphor = SHORT_METAPHORS["en"][word][i - 1]
        schemes.append({
            "n": i,
            "title": full_title,
            "displayTitle": display_title,
            "metaphor": clean_inline(metaphor),
            "shortMetaphor": short_metaphor,
            "color": clean_inline(color),
            "composition": clean_inline(composition),
            "imagery": clean_inline(imagery),
            "prompt": prompt,
            "sourceImage": source_img,
        })
    return schemes


def build_images(catalog: dict) -> None:
    try:
        from PIL import Image
    except ImportError:
        print("Pillow not installed: skipping WebP asset generation", file=sys.stderr)
        return
    total_in = total_out = 0
    for lang, words in catalog.items():
        for word in words:
            for s in word["schemes"]:
                src_rel = s.get("sourceImage")
                if not src_rel:
                    continue
                src_path = ROOT / src_rel
                if not src_path.exists():
                    print(f"WARN: missing poster source {src_path}", file=sys.stderr)
                    continue
                stem = f"{lang}/{word['id']}-{s['n']:02d}"
                out_dir = POSTERS / lang
                out_dir.mkdir(parents=True, exist_ok=True)
                with Image.open(src_path) as im:
                    im = im.convert("RGB")
                    orig_w, orig_h = im.size
                    total_in += src_path.stat().st_size
                    sizes = []
                    for w in WIDTHS:
                        if w > orig_w:
                            continue
                        h = round(orig_h * w / orig_w)
                        out_path = DOCS / "assets" / "posters" / f"{stem}-{w}.webp"
                        resized = im.resize((w, h), Image.Resampling.LANCZOS)
                        resized.save(out_path, "WEBP", quality=82, method=6)
                        sizes.append({"w": w, "h": h, "path": out_path.relative_to(DOCS).as_posix()})
                        total_out += out_path.stat().st_size
                    s["image"] = {
                        "ratio": round(orig_w / orig_h, 4),
                        "width": orig_w,
                        "height": orig_h,
                        "variants": sizes,
                        "fallback": sizes[-1]["path"],
                        "source": src_rel,
                    }
    print(f"Poster source total: {total_in/1048576:.1f} MB → WebP total: {total_out/1048576:.1f} MB")


def main() -> None:
    catalog = {"zh": [], "en": []}
    for lang in ("zh", "en"):
        for key, meta in WORD_META[lang].items():
            file_path = (ROOT / "examples" / meta["file"]) if lang == "zh" else (ROOT / "examples" / "english" / meta["file"])
            schemes = parse_schemes(file_path, lang, key if lang == "en" else meta["word"])
            word = {"id": key, "lang": lang, **meta, "schemes": schemes}
            if lang == "zh":
                word["local"] = meta["word"]
            catalog[lang].append(word)
    build_images(catalog)
    out = DOCS / "data.js"
    out.write_text("/* Generated from Markdown sources by tools/build_site.py — do not edit by hand. */\nwindow.FA_CATALOG = " + json.dumps(catalog, ensure_ascii=False, indent=2) + ";\n", encoding="utf-8")
    total = sum(len(w["schemes"]) for lang in catalog.values() for w in lang)
    with_img = sum(1 for lang in catalog.values() for w in lang for s in w["schemes"] if s.get("sourceImage"))
    with_prompt = sum(1 for lang in catalog.values() for w in lang for s in w["schemes"] if s.get("prompt"))
    print(f"Wrote {out.relative_to(ROOT)}: {len(catalog['zh'])+len(catalog['en'])} words, {total} schemes, {with_img} with posters, {with_prompt} with generation prompts")


if __name__ == "__main__":
    main()
