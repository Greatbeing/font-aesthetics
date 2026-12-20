<p align="center">
  <img src="https://img.shields.io/badge/Agent-Skill-b7442d?style=flat-square" alt="Agent Skill">
  <img src="https://img.shields.io/badge/Type-Typography%20%2B%20Metaphor-8d6b2f?style=flat-square" alt="Typography + Metaphor">
  <img src="https://img.shields.io/badge/Learning-Self--Evolving-2c343c?style=flat-square" alt="Self-Evolving">
</p>

<h1 align="center">✨ Font Aesthetics</h1>
<h3 align="center">Teach Your AI Agent to Design Typographic Images That Think</h3>

<p align="center">
  Not a prompt template. A design philosophy in a Skill.
</p>

<p align="center">
  <a href="https://greatbeing.github.io/font-aesthetics/"><b>✦ 进入线上展厅 · Visit the online exhibition ↗</b></a><br>
  <sub>10 words · 50 visual propositions · 27 posters · 2 languages — an interactive gallery of visual thought.</sub>
</p>

<p align="center">
  <a href="https://greatbeing.github.io/font-aesthetics/">
    <img src="docs/assets/preview-hero.jpg" alt="字体美学 · Font Aesthetics — 线上展览首页" width="100%">
  </a>
</p>

<p align="center">
  English edition included — the same deep-metaphor method, rebuilt for Latin letterforms.<br>
  See <a href="references/english-metaphor-mapping.md"><code>english-metaphor-mapping.md</code></a>, <a href="references/english-prompt-templates.md"><code>english-prompt-templates.md</code></a>, <a href="references/english-evolution.md"><code>english-evolution.md</code></a>, and <a href="examples/english/"><code>examples/english/</code></a>.
</p>

---

> Install this Skill in your AI agent. Then just say a word — the AI understands its meaning, builds a visual metaphor, and creates an image where the text isn't decoration. It's the soul.

```
You say: "孤独"

AI thinks: Loneliness ≠ a person alone.
           = Absence of response. Scale imbalance. Sound that never reaches.

AI designs: 16:9 black field. The left character whole and sharp;
            the right one dissolving into dust that drifts away and never arrives.
```

---

## What It Does

| Stage | Action |
|-------|--------|
| **1. Dive Deep** | Feels the word's emotion, metaphor, spirit type, spatial tendency |
| **2. Let Metaphor Choose Form** | Auto-selects style, aspect ratio, color, material — the word itself decides |
| **3. Shape Characters into Metaphor** | Stretches, fractures, grows the typography to embody the meaning |
| **4. Scene Fusion** | Type is not pasted onto the image — it IS the scene: architecture, path, window, trace, reflection, dissolution. Word occupies 35–50% of frame; scene-world > word-structure > narrative detail. |
| **5. Model Adaptation** | Naturally adapts to different AI models' text capabilities |
| **6. Self-Evolution** | Feels feedback, diagnoses by intuition, iterates, learns your taste |

> **Not a prompt copier. A design thinker with a personality.**

---

## Why This Exists

This started with a WeChat article — 8000+ words of GPT-Image2 prompts about typographic aesthetics, created by **小小东** and refined by **你说的完全正确**.

The prompts were brilliant. But they had three problems:

1. **Too long to carry in context.** No agent can load 8000 tokens of fixed text and stay responsive.
2. **Missing decision logic.** They tell the image model *what to do*, not the agent *how to decide*.
3. **Dead on arrival.** Paste once, use once. No learning. No evolution.

So I distilled them. Not by copying — by extracting the *methodology*. The design philosophy. The decision tree. Then I wrapped it in a three-layer progressive loading architecture and added a self-learning engine.

**This Skill is the result.**

---

## The Evolution Engine

What makes this different: every generation feeds into the next.

```
Generate → Collect Feedback → Diagnose → Iterate → Generate Again
    ↑                                                        │
    └────────── Preference Learning · Long Memory ───────────┘
```

**Three-tier response:**

| Signal | Strategy | Action |
|--------|----------|--------|
| "Tone feels off" | **Light adjust** | Tweak 1-2 parameters, keep the skeleton |
| "Style doesn't match" | **Rebuild** | Change visual strategy, keep the metaphor |
| "Completely wrong" | **Overthrow** | Restart from semantic analysis |

**Preference learning:** Your preferred styles, colors, aspect ratios, and complexity levels accumulate over time. After 3 successful uses of a style, it becomes a "strong preference." After 2 rejections, it gets de-weighted.

> **Implementation dependency:** Within a single conversation, preferences are read directly from the dialogue history. Cross-session accumulation requires the host agent platform to provide persistent memory (a memory file, user profile, or similar) — this Skill is static Markdown and ships no storage layer of its own. Without host-side memory, preference learning applies within the current conversation only. Full mechanism: `references/evolution.md` (Chinese) / `references/english-evolution.md` (English).

---

## Showcase

<p align="center">
  <b>Same Skill. Five Chinese words. Twenty-five visions.</b><br>
  <sub>All 25 schemes rendered — every poster is a monumental object in which the letterform itself is the metaphor.</sub>
</p>

<table>
<tr>
  <td align="center" width="50%">
    <b>爱情 · 熔</b><br>
    <em>"Molten gold where two metals meet"</em><br>
    <img src="examples/images/zh/love-02.jpg" width="100%">
  </td>
  <td align="center" width="50%">
    <b>幸福 · 暖</b><br>
    <em>"The only light in the room"</em><br>
    <img src="examples/images/zh/happiness-04.jpg" width="100%">
  </td>
</tr>
<tr>
  <td align="center" width="50%">
    <b>欲望 · 燃</b><br>
    <em>"The strokes are the fire"</em><br>
    <img src="examples/images/zh/desire-02.jpg" width="100%">
  </td>
  <td align="center" width="50%">
    <b>奋斗 · 锻</b><br>
    <em>"White-hot steel under the hammer"</em><br>
    <img src="examples/images/zh/struggle-01.jpg" width="100%">
  </td>
</tr>
<tr>
  <td align="center" width="50%">
    <b>孤独 · 空</b><br>
    <em>"The word is an opening of light"</em><br>
    <img src="examples/images/zh/loneliness-01.jpg" width="100%">
  </td>
  <td align="center" width="50%">
    <b>幸福 · 织</b><br>
    <em>"Woven, one thread at a time"</em><br>
    <img src="examples/images/zh/happiness-05.jpg" width="100%">
  </td>
</tr>
</table>

<p align="center">
  <a href="examples/爱情_字体美学五方案.md">爱情 5×</a> ·
  <a href="examples/幸福_字体美学五方案.md">幸福 5×</a> ·
  <a href="examples/欲望_字体美学五方案.md">欲望 5×</a> ·
  <a href="examples/奋斗_字体美学五方案.md">奋斗 5×</a> ·
  <a href="examples/孤独_字体美学五方案.md">孤独 5×</a>
  <br>
  <sub>Each word → 5 completely different visual languages. See all 50 posters in the <a href="https://greatbeing.github.io/font-aesthetics/#gallery">online gallery</a> or in <code>examples/</code>.</sub>
</p>

<p align="center">
  <b>English Showcase — Same Method. Five Words. Twenty-five Posters.</b><br>
  <sub>The same method, rebuilt for Latin letterforms: ligature, counter, tracking, baseline and case become the metaphor.</sub>
</p>

<table>
<tr>
  <td align="center" width="50%">
    <b>LOVE · Weld</b><br>
    <em>"The seam is the strongest part"</em><br>
    <img src="examples/english/images/LOVE-05.jpg" width="100%">
  </td>
  <td align="center" width="50%">
    <b>HAPPINESS · Glass</b><br>
    <em>"Weightless, and it knows it"</em><br>
    <img src="examples/english/images/HAPPINESS-02.jpg" width="100%">
  </td>
</tr>
<tr>
  <td align="center" width="50%">
    <b>DESIRE · Ember</b><br>
    <em>"Still burning after the fire"</em><br>
    <img src="examples/english/images/DESIRE-04.jpg" width="100%">
  </td>
  <td align="center" width="50%">
    <b>STRUGGLE · Bolt</b><br>
    <em>"The strike, and what stands after it"</em><br>
    <img src="examples/english/images/STRUGGLE-04.jpg" width="100%">
  </td>
</tr>
<tr>
  <td align="center" width="50%">
    <b>LONELINESS · Shadow</b><br>
    <em>"It exists only as a shadow"</em><br>
    <img src="examples/english/images/LONELINESS-04.jpg" width="100%">
  </td>
  <td align="center" width="50%">
    <b>LOVE · Ligature</b><br>
    <em>"Four letters, one unbroken object"</em><br>
    <img src="examples/english/images/LOVE-01.jpg" width="100%">
  </td>
</tr>
</table>

<p align="center">
  <a href="examples/english/LOVE.md">LOVE 5×</a> ·
  <a href="examples/english/HAPPINESS.md">HAPPINESS 5×</a> ·
  <a href="examples/english/DESIRE.md">DESIRE 5×</a> ·
  <a href="examples/english/STRUGGLE.md">STRUGGLE 5×</a> ·
  <a href="examples/english/LONELINESS.md">LONELINESS 5×</a>
  <br>
  <sub>All 50 schemes include a ready-to-use generation prompt. Posters are catalogued in <a href="examples/english/images/README.md"><code>examples/english/images/README.md</code></a> and <a href="examples/images/README.md"><code>examples/images/README.md</code></a>.</sub>
</p>

---

## Quick Start

### Step 1: Install the Skill

```bash
git clone https://github.com/Greatbeing/font-aesthetics.git \
  ~/your-agent/skills/font-aesthetics
```

Upload `SKILL.md` and the entire `references/` folder through your agent's skill management UI. Keep the directory structure intact.

### Step 2: Use It

```
"Generate a font aesthetics image for '自由'"
"Make a concept poster for '控制'"
"Use the 小小东 style for '时间'"
"Which metaphor would work best for '沉默'?"
```

### Step 3: Give Feedback

After each generation, answer one question. The Skill learns.

```
"Does the metaphor feel accurate?" → 3/5
→ Agent: "Diagnosing... metaphor too surface-level. Switching approach."
→ Agent regenerates with deeper analysis.
```

---

## Files

```
font-aesthetics/
├── SKILL.md                          # Core: personality + workflow + bottom lines
├── UPGRADE-NOTES.md                  # Design philosophy: personality-driven design
├── CHANGELOG.md                      # Version history
├── README.md                         # This file
├── LICENSE                           # MIT
├── docs/                             # GitHub Pages exhibition (static, data-driven, zero runtime dependencies)
│   ├── index.html                    # Hero, curatorial note, gallery, atelier, method, install
│   ├── styles.css                    # Ink / paper dual lighting, responsive editorial layout
│   ├── app.js                        # Gallery rooms, lightbox, atelier, theme, motion
│   ├── data.js                       # Generated from the Markdown examples
│   ├── assets/                       # Responsive WebP poster variants + social cover
│   └── README.md                     # How to publish and regenerate the site
├── tools/
│   └── build_site.py                 # Rebuild catalogue + WebP variants (requires Pillow to render images)
├── references/
│   ├── metaphor-mapping.md           # Metaphor notebook: deep word → metaphor mappings
│   ├── prompt-templates.md           # Two prompt templates + Chinese AI image-model caveats
│   ├── evolution.md                  # Growth instinct: feedback → diagnosis → iteration
│   ├── english-metaphor-mapping.md   # English metaphor notebook: 22 words, Latin letterform toolbox
│   ├── english-prompt-templates.md   # English prompt templates (Author + Xiao Xiaodong), English spelling checks
│   └── english-evolution.md          # English growth instinct: feedback → diagnosis → iteration
└── examples/
    ├── 爱情_字体美学五方案.md         # 5 schemes each + generation prompts + local poster links
    ├── 幸福_字体美学五方案.md
    ├── 欲望_字体美学五方案.md
    ├── 奋斗_字体美学五方案.md
    ├── 孤独_字体美学五方案.md
    ├── images/                       # 25 Chinese posters + catalogue README
    │   └── zh/                       # love-01.jpg … loneliness-05.jpg
    ├── english/                      # LOVE, HAPPINESS, DESIRE, STRUGGLE, LONELINESS — 5 schemes + prompts each
    │   └── images/                   # 25 English posters + catalogue README
    └── legacy/                       # Edition I–II posters, kept for provenance only
```

### Notes on the archive

- **All 50 schemes are rendered**: 25 Chinese posters (`examples/images/zh/`) and 25 English posters (`examples/english/images/`). Every scheme carries the exact prompt that produced its poster, so each image and its prompt stay in sync.
- Posters were generated with **Nano Banana 3** and **Seedream 5.5** (OpenDesign Go) at 2K, then checked glyph by glyph. Spelling and character accuracy remain the Skill's hard line — re-check any new render before publishing.
- `examples/legacy/` holds the first-generation posters (Edition I–II). They are kept for provenance only and are not part of the current edition.
- The exhibition at **https://greatbeing.github.io/font-aesthetics/** is generated from these same Markdown files by `tools/build_site.py`, so the gallery counts and edition titles stay grounded in the source of truth.

## Key Design Decisions

| Decision | Why |
|----------|-----|
| **Personality-driven, not rule-driven** | Defining "who you are" generates better behavior than listing "what you can't do" |
| **Two prompt templates, not one** | Different words need different approaches — Author is deep, Xiao Xiaodong is punchy |
| **No fixed style/aspect/color** | Every word has its own visual soul — forcing uniformity kills the art |
| **Bottom lines as self-respect, not external rules** | The artist won't accept bad work because of aesthetic pride, not because of rules |
| **Self-evolving** | Each feedback loop sharpens the next attempt; taste is remembered within a conversation, and across sessions only when the host agent supplies persistent memory |

---

## Platform Compatibility

The Skill is plain Markdown with no platform-specific code — its core requirement is only that the agent can load `SKILL.md` plus the `references/` folder.

| Platform | Setup | Status |
|----------|-------|--------|
| **Any markdown-skill agent** | Point the agent to `SKILL.md` + `references/` | ✅ Core mechanism — all the Skill needs |
| **Claude Code / Windsurf / Cursor** | Clone into the host's skills/rules directory (check your host version's directory convention) | 🔧 Expected to work — not re-tested for every host release |
| **WorkBuddy / QClaw / OpenClaw** | Upload `SKILL.md` + `references/` via the skill management UI | 🔧 Expected to work — verify your host's token budget |

> Platform-specific directory conventions and context limits vary. The ✅ row is what the Skill actually guarantees; the 🔧 rows are reference setups, not a compatibility guarantee.

---

## Credits & Inspiration

This Skill is built upon the pioneering work of:

- **小小东** — Original "typographic concept poster" prompt design (source of Template B)
- **你说的完全正确** — Extended version with 14 design constraints (source of Template A's 14 rules, re-distilled by this repo's author)

Prompt sources: [WeChat Article](https://mp.weixin.qq.com/s/c9R-1bx01nrzbZp9hN-3sQ)

---

## License

MIT

---

<p align="center">
  <b>Words are not just text. They are visual thoughts waiting to be born.</b>
</p>
