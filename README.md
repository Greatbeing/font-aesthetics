<p align="center">
  <img src="https://img.shields.io/badge/Agent-Skill-22d3ee?style=for-the-badge" alt="Agent Skill">
  <img src="https://img.shields.io/badge/Type-Typography%20%2B%20Metaphor-a78bfa?style=for-the-badge" alt="Typography + Metaphor">
  <img src="https://img.shields.io/badge/Evolving-Self--Learning-34d399?style=for-the-badge" alt="Self-Learning">
</p>

<h1 align="center">✨ Font Aesthetics</h1>
<h3 align="center">Teach Your AI Agent to Design Typographic Images That Think</h3>

<p align="center">
  Not a prompt template. A design philosophy in a Skill.
</p>

<p align="center">
  Now with English support — the same deep-metaphor method, rebuilt for Latin letterforms.<br>
  See <code>references/english-metaphor-mapping.md</code>, <code>references/english-prompt-templates.md</code>, <code>references/english-evolution.md</code>, and <code>examples/english/</code>.
</p>

---

> Install this Skill in your AI agent. Then just say a word — the AI understands its meaning, builds a visual metaphor, and creates an image where the text isn't decoration. It's the soul.

```
You say: "孤独"

AI thinks: Loneliness ≠ a person alone.
           = Absence of response. Scale imbalance. Sound that never reaches.

AI designs: 3:4 vertical. Deep black. Two characters spaced 440px apart.
            Triple-fading echoes downward. A distant warm light — unreachable.
```

---

## What It Does

| Stage | Action |
|-------|--------|
| **1. Dive Deep** | Feels the word's emotion, metaphor, spirit type, spatial tendency |
| **2. Let Metaphor Choose Form** | Auto-selects style, aspect ratio, color, material — the word itself decides |
| **3. Shape Characters into Metaphor** | Stretches, fractures, grows the typography to embody the meaning |
| **4. Visual Hierarchy** | Three tiers: Text (50%+) > Metaphor elements > Atmosphere |
| **5. Model Adaptation** | Naturally adapts to different AI models' text capabilities |
| **6. Self-Evolution** | Feels feedback, diagnoses by intuition, iterates, learns your taste |

> **Not a prompt copier. A design thinker with a personality.**

---

## Why This Exists

Two weeks ago, I read a WeChat article — 8000+ words of GPT-Image2 prompts about typographic aesthetics, created by **小小东** and refined by **你说的完全正确**. 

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
  <b>Same Skill. Four words. Twenty visions.</b>
</p>

<table>
<tr>
  <td align="center" width="50%">
    <b>爱情 · 双星轨道</b><br>
    <em>"Two stars locked in eternal orbit"</em><br>
    <img src="examples/images/zh/73389eb4b6d2461c9307eb14b08940f2.png" width="100%">
  </td>
  <td align="center" width="50%">
    <b>幸福 · 暖光镂空</b><br>
    <em>"Warm light shining through cut-out letters"</em><br>
    <img src="examples/images/zh/8cb36155c26b4552babcd44767e83741.png" width="100%">
  </td>
</tr>
<tr>
  <td align="center" width="50%">
    <b>欲望 · 丝绒金液</b><br>
    <em>"Liquid gold swirling in black velvet"</em><br>
    <img src="examples/images/zh/b1c9ed7128e9447eb7b1d9198f2b46c4.png" width="100%">
  </td>
  <td align="center" width="50%">
    <b>奋斗 · 攀登者</b><br>
    <em>"A climber's silhouette against golden dawn"</em><br>
    <img src="examples/images/zh/d53daf4588b5485b80f4aa54025fa4d9.png" width="100%">
  </td>
</tr>
<tr>
  <td align="center" width="50%">
    <b>欲望 · 万手攀援</b><br>
    <em>"A thousand hands reaching upward — desire as collective gravity"</em><br>
    <img src="examples/images/zh/2c0a8d0ee0ff421088136166e6186ef0.png" width="100%">
  </td>
  <td align="center" width="50%">
    <b>奋斗 · 千里长跑</b><br>
    <em>"A thousand runners on a winding mountain road at dawn"</em><br>
    <img src="examples/images/zh/55500f54730445f2996d9968ba322315.png" width="100%">
  </td>
</tr>
<tr>
  <td align="center" colspan="2">
    <b>幸福 · 人间烟火</b><br>
    <em>"Happiness is a warm bowl of rice — the ordinary, the abundant"</em><br>
    <img src="examples/images/zh/f587d107f4964d6bb7806be34b9d6fe7.png" width="100%">
  </td>
</tr>
</table>

<p align="center">
  <a href="examples/爱情_字体美学五方案.md">爱情 5×</a> ·
  <a href="examples/幸福_字体美学五方案.md">幸福 5×</a> ·
  <a href="examples/欲望_字体美学五方案.md">欲望 5×</a> ·
  <a href="examples/奋斗_字体美学五方案.md">奋斗 5×</a>
  <br>
  <sub>Each word → 5 completely different visual languages. See all 20 designs → <code>examples/</code></sub>
</p>

<p align="center">
  <b>English Showcase — Same Method. Five Words. Five Posters.</b>
</p>

<table>
<tr>
  <td align="center" width="50%">
    <b>LOVE · One Continuous Line</b><br>
    <em>"One unbroken line — love refusing to be two things"</em><br>
    <img src="examples/english/images/LOVE.png" width="100%">
  </td>
  <td align="center" width="50%">
    <b>HAPPINESS · Steps Toward the Sun</b><br>
    <em>"A rising baseline — joy lifting off the page"</em><br>
    <img src="examples/english/images/HAPPINESS.png" width="100%">
  </td>
</tr>
<tr>
  <td align="center" width="50%">
    <b>DESIRE · Letters Stretched Like Flame</b><br>
    <em>"Stretched like flame — desire pulling the word upward"</em><br>
    <img src="examples/english/images/DESIRE.png" width="100%">
  </td>
  <td align="center" width="50%">
    <b>STRUGGLE · Fractured Letters Under Pressure</b><br>
    <em>"Cracked steel holding the line — pressure that cannot break it"</em><br>
    <img src="examples/english/images/STRUGGLE.png" width="100%">
  </td>
</tr>
<tr>
  <td align="center" colspan="2">
    <b>LONELINESS · A Small Word in a Vast Empty Field</b><br>
    <em>"The emptiness is the image — a small word, widely tracked, in a vast field"</em><br>
    <img src="examples/english/images/LONELINESS.png" width="50%">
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
  <sub>Each word → 5 completely different visual languages. Hero poster for each word → <code>examples/english/images/</code></sub>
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
├── references/
│   ├── metaphor-mapping.md           # Metaphor notebook: deep word → metaphor mappings
│   ├── prompt-templates.md           # Two prompt templates (Author + Xiao Xiaodong)
│   ├── evolution.md                  # Growth instinct: feedback → diagnosis → iteration
│   ├── english-metaphor-mapping.md   # English metaphor notebook: 22 words, Latin letterform toolbox
│   ├── english-prompt-templates.md   # English prompt templates (Author + Xiao Xiaodong), English spelling checks
│   └── english-evolution.md          # English growth instinct: feedback → diagnosis → iteration
└── examples/
    ├── 爱情_字体美学五方案.md         # 5 schemes each + generation prompts
    ├── 幸福_字体美学五方案.md
    ├── 欲望_字体美学五方案.md
    ├── 奋斗_字体美学五方案.md
    ├── 孤独_字体美学五方案.md
    ├── images/zh/                    # Self-hosted showcase images (Chinese)
    └── english/                      # LOVE, HAPPINESS, DESIRE, STRUGGLE, LONELINESS — 5 schemes each + poster images
```

## Key Design Decisions

| Decision | Why |
|----------|-----|
| **Personality-driven, not rule-driven** | Defining "who you are" generates better behavior than listing "what you can't do" |
| **Two prompt templates, not one** | Different words need different approaches — Author is deep, Xiao Xiaodong is punchy |
| **No fixed style/aspect/color** | Every word has its own visual soul — forcing uniformity kills the art |
| **Bottom lines as self-respect, not external rules** | The artist won't accept bad work because of aesthetic pride, not because of rules |
| **Self-evolving** | Each conversation makes the skill better — it remembers your taste |

---

## Platform Compatibility

The Skill is plain Markdown with no platform-specific code — its core requirement is only that the agent can load `SKILL.md` plus the `references/` folder.

| Platform | Setup | Status |
|----------|-------|--------|
| **Any markdown-skill agent** | Point agent to SKILL.md + references/ | ✅ Core mechanism — all the Skill needs |
| **Claude Code / Windsurf / Cursor** | `git clone` into the framework's skills/rules directory | 🔧 Expected to work — test on your side |
| **OpenClaw / WorkBuddy / QClaw** (Tencent) | Upload SKILL.md + references/ via skill management UI | 🔧 Expected to work — verify token budget |

> Platform-specific directory conventions and context limits vary. The ✅ row is what the Skill actually guarantees; the 🔧 rows are community-reported setups we have not re-verified on every release.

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
