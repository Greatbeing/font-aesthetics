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

# Curated, language-specific editorial metadata for the ten rooms. Scheme structure
# (titles, metaphors, imagery, prompts, posters) is always parsed from the Markdown.
WORD_META = {
    "zh": {
        "love": {
            "word": "爱情", "latin": "LOVE", "index": "01", "file": "爱情_字体美学五方案.md",
            "essence": "不是谁覆盖谁，是两股力在同一个频率上彼此牵引。",
            "statement": "缠、熔、溺、嫁、振——爱不是一种形状，是五种物质里同一种靠近。",
            "palette": ["朱红丝", "熔金", "冷蓝水", "羊脂玉", "鎏金弦"],
            "colors": ["#d1483a", "#e9a24b", "#7fb8d8", "#f0ead8", "#d9b56a"],
            "accent": "#e9a24b", "glow": "#7a3b2e",
        },
        "happiness": {
            "word": "幸福", "latin": "HAPPINESS", "index": "02", "file": "幸福_字体美学五方案.md",
            "essence": "幸福不在远处，在被认真对待的日常里。",
            "statement": "透、叠、糖、暖、织——幸福从不宏大，它是被光穿过的那一层。",
            "palette": ["琥珀金", "宣纸白", "糖霜白", "暖金光", "蜜桃线"],
            "colors": ["#e8a33d", "#efe6d2", "#ffffff", "#f5c56a", "#f0a58e"],
            "accent": "#f5c56a", "glow": "#8a5a2a",
        },
        "desire": {
            "word": "欲望", "latin": "DESIRE", "index": "03", "file": "欲望_字体美学五方案.md",
            "essence": "它先让你看见美，再让你忘了代价。",
            "statement": "蚀、燃、磁、碎、蜜——欲望是五种无法逃逸的力。",
            "palette": ["酸蚀银", "火焰金", "铁屑灰", "水银银", "琥珀蜜"],
            "colors": ["#cfd6dc", "#f08a3c", "#9aa4ac", "#e2e7ea", "#e8a33d"],
            "accent": "#f08a3c", "glow": "#6e2a1e",
        },
        "struggle": {
            "word": "奋斗", "latin": "STRUGGLE", "index": "04", "file": "奋斗_字体美学五方案.md",
            "essence": "不是不累，是把重量一环一环挣开。",
            "statement": "锻、裂、锈、冻、沉——奋斗不是胜利的姿态，是还在继续的证据。",
            "palette": ["白热钢", "花岗岩", "锈橙", "冰川蓝", "铸铁黑"],
            "colors": ["#f0b64a", "#8d8f92", "#d1602a", "#7fb8d8", "#3a3d42"],
            "accent": "#f0b64a", "glow": "#6b4a22",
        },
        "loneliness": {
            "word": "孤独", "latin": "LONELINESS", "index": "05", "file": "孤独_字体美学五方案.md",
            "essence": "不是一个人，是回应始终没有抵达。",
            "statement": "空、散、霜、沉、微——孤独是五处没有人回答的地方。",
            "palette": ["光洞白", "冷尘灰", "霜白", "深水蓝", "墨黑"],
            "colors": ["#f6f1e4", "#9aa4ac", "#eaf1f6", "#2c5f7a", "#0d0f13"],
            "accent": "#f6f1e4", "glow": "#2b3a52",
        },
    },
    "en": {
        "love": {
            "word": "LOVE", "local": "爱情", "index": "01", "file": "LOVE.md",
            "essence": "Love is not a symbol — it is the shape two things make when they meet.",
            "statement": "Ligature, Counter, Braid, Submerge, Weld: five ways two separate things become one word.",
            "palette": ["Molten gold", "Warm light", "Crimson silk", "Cold water", "Weld orange"],
            "colors": ["#e9c46a", "#f5d9a0", "#c2352f", "#7fb8d8", "#f08a3c"],
            "accent": "#e9c46a", "glow": "#6b3a24",
        },
        "happiness": {
            "word": "HAPPINESS", "local": "幸福", "index": "02", "file": "HAPPINESS.md",
            "essence": "Happiness is not a place — it is the second you leave the ground.",
            "statement": "Lift, Glass, Glow, Weave, Feather: five ways joy takes weight off the word.",
            "palette": ["Warm gold", "Pearl glass", "Glow amber", "Peach yarn", "Feather white"],
            "colors": ["#e9c46a", "#e8eef2", "#f5c56a", "#f0a58e", "#ffffff"],
            "accent": "#f5c56a", "glow": "#7a5a2a",
        },
        "desire": {
            "word": "DESIRE", "local": "欲望", "index": "03", "file": "DESIRE.md",
            "essence": "Desire is the shape of being drawn beyond yourself.",
            "statement": "Smoke, Stretch, Void, Ember, Tension: five distances you cannot close.",
            "palette": ["Smoke silver", "Crimson", "Lacquer red", "Ember orange", "Steel wire"],
            "colors": ["#dfe5ea", "#c2352f", "#8f1d24", "#f08a3c", "#b9c4cc"],
            "accent": "#f08a3c", "glow": "#5a1f1c",
        },
        "struggle": {
            "word": "STRUGGLE", "local": "奋斗", "index": "04", "file": "STRUGGLE.md",
            "essence": "The crack is not the end of the word.",
            "statement": "Split, Rust, Ice, Bolt, Crush: five ways something is broken and still standing.",
            "palette": ["Forged steel", "Rust orange", "Glacier blue", "Bolt violet", "Heavy iron"],
            "colors": ["#9aa4ac", "#d1602a", "#7fb8d8", "#b9a6ff", "#4a4d52"],
            "accent": "#d1602a", "glow": "#5a2f1c",
        },
        "loneliness": {
            "word": "LONELINESS", "local": "孤独", "index": "05", "file": "LONELINESS.md",
            "essence": "The emptiness is the image.",
            "statement": "Fog, Hollow, Tiny, Shadow, Drift: five ways the word comes apart in silence.",
            "palette": ["Fog white", "Hollow stone", "Night black", "Warm wall", "Drift grey"],
            "colors": ["#eef0f1", "#c9c2b4", "#0d0f13", "#e6d9c0", "#8c949c"],
            "accent": "#e6d9c0", "glow": "#2a3a4a",
        },
    },
}

ZH_KEYS = {"爱情": "love", "幸福": "happiness", "欲望": "desire", "奋斗": "struggle", "孤独": "loneliness"}


def clean_inline(s: str) -> str:
    return s.replace("`", "").replace("**", "").strip()


def parse_schemes(path: Path, lang: str) -> list[dict]:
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
        img_m = re.search(r"!\[[^\]]*\]\(([^)]+)\)", part)
        source_img = img_m.group(1) if img_m else ""
        if source_img and not source_img.startswith(("http", "/")):
            resolved = (path.parent / source_img).resolve()
            try:
                source_img = resolved.relative_to(ROOT).as_posix()
            except ValueError:
                source_img = ""
        if lang == "zh":
            title = re.sub(r"^方案[一二三四五]：", "", heading).strip()
            metaphor = fields.get("核心隐喻", "")
            color = fields.get("色彩", "")
            composition = fields.get("构图", "")
            imagery = fields.get("意象阐释", "")
            short = clean_inline(metaphor)
        else:
            title = re.sub(r"\s*★\s*Hero Scheme\s*$", "", heading).strip()
            metaphor = clean_inline(fields.get("Core metaphor", ""))
            color = clean_inline(fields.get("Color", ""))
            composition = clean_inline(fields.get("Composition", ""))
            imagery = clean_inline(fields.get("Imagery interpretation", ""))
            short = metaphor.split(" · ")[0].strip()
        schemes.append({
            "n": i,
            "title": title,
            "displayTitle": title,
            "metaphor": clean_inline(metaphor),
            "shortMetaphor": short,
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
                        resized.save(out_path, "WEBP", quality=84, method=6)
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
            schemes = parse_schemes(file_path, lang)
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
