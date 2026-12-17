# Changelog

本仓库不沿用语义化版本号前的历史以 commit 记录为准；自 v1.1.0 起记录用户可感知的变更。

## v2.0.1 — 2026-12-17

勘误与替换版本：修正一处缺字海报，并把首屏精选与造像台换成模型生成的主视觉。

### 修正

- **LONELINESS · Fog 缺字**：上一版该海报把 LONELINESS 断成两行，渲染为 “LONE / NESS”，少了 “LI”。已按「单行、十字齐全、绝不拆行」的提示词重绘并替换，示例文档中的提示词同步更新。
- **全量复核**：英文 25 张终选重新逐字母核对，其余 24 张无误；中文 25 张此前已逐字核对。

### 替换

- **首屏精选（Featured）**：不再复用展厅海报，改为 6 张专属主视觉（爱情·熔金 / 幸福·暖光 / 欲望·焰 / 奋斗·锻 / 孤独·光洞 / LOVE·Ligature），统一 3:4 画幅，轮播时画框不再跳变；点击主视觉直接进入对应展厅。
- **造像台（Atelier）**：六个预设词（自由 / 控制 / 时间 / 沉默 / 梦 / 远方）由 CSS 排版示意图改为模型生成的海报，提示词与海报一致；输入任意自定义词时不再显示示意图，只呈现造像委托。

### 资源

- 新增 `docs/assets/hero/`（6 张主视觉，480w / 900w WebP）与 `docs/assets/atelier/`（6 张造像台海报）；站点海报资源合计约 9.1 MB。

## v2.0.0 — 2026-12-17

「字即物」版本：十个词、五十个方案全部重新构思并重新出图，线上展览与示例文档同步换新。

### 重新策划与生成

- **五十个方案全部重做**。旧方案（双星轨道、暖光镂空、丝绒金液、攀登者、消散的回声……）不再沿用，改为五十个全新命题，每个命题进入一个独立的物质世界：缠、熔、溺、嫁、振 / 透、叠、糖、暖、织 / 蚀、燃、磁、碎、蜜 / 锻、裂、锈、冻、沉 / 空、散、霜、沉、微；英文为 Ligature、Counter、Braid、Submerge、Weld / Lift、Glass、Glow、Weave、Feather / Smoke、Stretch、Void、Ember、Tension / Split、Rust、Ice、Bolt、Crush / Fog、Hollow、Tiny、Shadow、Drift。
- **表现方式升级为「字即物 + 电影级多元素」**：字占画面 60%–80%，是唯一主体；笔画自身成为隐喻（熔、缠、溺、蚀、冻、裂……），并叠加火星、金雨、丝线、酸雾、磁力线、碎镜、水花、冰晶等元素与体积光、粒子、景深。
- **模型与规格**：全部由 OpenDesign Go 的 Nano Banana 3 与 Seedream 5.5 生成，2K 输出，共 100 张候选（每个方案两个模型各一张），逐张校验字形后择优；其中「缠」「振」两案因线材结构影响可读性，追加了字形强化提示词重绘。
- **旧海报归档**：第一、二回海报移入 `examples/legacy/`，仅作历史留存，不参与站点与示例展示。

### 仓库与站点

- 十份示例文档全部重写：每个方案含核心隐喻、色彩、构图、意象阐释、**与海报完全一致的生成提示词**与本地海报链接；新增 `examples/images/README.md` 与 `examples/english/images/README.md` 两份图录。
- 站点数据由 `tools/build_site.py` 从新文档重建：50 张海报、50 条提示词全部就绪，展厅不再有「未显影」概念牌；首屏精选、展厅文案、社交封面与 README 预览图同步更新。
- `tools/build_site.py` 修正图片路径解析（按 Markdown 所在目录解析相对路径），避免英文海报路径错位。

### 已知未修项（如实记录）

- 站点海报资源（480w / 900w WebP）合计约 7.5 MB，随 50 张海报增加而变重；如需更轻，可再降一档质量或改为 400w / 800w。
- 英文展厅的分享式地址由 `#gallery/en/LOVE` 改为小写 `#gallery/en/love`。

## v1.2.0 — 2026-12-16

「展览与一致性」版本：新增线上展厅，补齐英文示例提示词，并修复评审发现的文档断链与口径冲突。

### 新增：线上展览（GitHub Pages）

- 用一套独立策展的静态站点替代初版落地页：`docs/index.html`、`styles.css`、`app.js`、`data.js` 与 `docs/assets/`，无运行时框架依赖。站点入口已设为仓库 About 的 Website 链接：<https://greatbeing.github.io/font-aesthetics/>。
- 新结构按「展厅」浏览十词五十案：每词一个独立展厅（中文 / English 切换），27 张现行海报以大幅编辑式网格呈现；23 个概念方案明确标注“未显影 / UNREALIZED”，并以可读的字体概念牌而非空白占位呈现。
- 新增 **造像台（The Atelier）**：六个完整策展命题（自由 / 控制 / 时间 / 沉默 / 梦 / 远方）+ 任意词造像委托，可一键复制给 Agent；**六次转译**方法论、**灯箱**（色彩、构图、完整意象与生成提示词、上一件/下一件、焦点约束）与「夜展 / 纸色」双灯光。
- 展示资产改为响应的 WebP 变体（480w / 900w，共 3.8 MB，较约 47 MB 源 PNG 显著变轻），附带副标题、Open Graph 元数据与骨架化加载。`tools/build_site.py` 可从 Markdown 重建 `data.js` 与图片变体。
- 视觉：墨夜与暖纸对照的展览识别、朱砂与旧金点缀、衬线巨幅标题、精选作品轮换、细颗粒、滚动显现、键盘可达的导航与移动端独立菜单——移动端导航不再挤压换行。

### 修复：示例与文档一致性

- **中文示例配图断链**：五份中文示例里的 20 处 `examples/images/zh/...` 相对链接改为 `images/zh/...`，与文件所在目录一致（20/20 修复）。
- **LOVE 展示口径**：README 英文 Showcase 改用现行方案一 *The O Is a Living Heart* 与 `LOVE-heart.png`；`examples/english/images/README.md` 区分 5 张各词 hero、LOVE 的 Kintsugi / Lighthouse 两张额外当前海报，以及仅作历史留存的旧稿 `LOVE.png`。
- **英文提示词补齐**：为 HAPPINESS、DESIRE、STRUGGLE、LONELINESS 四个文件共 20 个方案补上可直接使用的英文 Generation prompt，与 LOVE.md 体裁统一——现在全部 50 个方案都有提示词。
- **拼写示例修正**：STRUGGLE 方案四「Two Weights Arguing」中 `STRU in Black, GLE in Light` 少了一个 G，更正为 `STRUG in Black, GLE in Light`。
- **中文 Showcase 口径**：README 标题更新为「五词、二十五案、20 张海报 + 孤独 5 个提示词方案待显影」，补上「孤独 5×」入口与准确链接；新增 `docs/`、`tools/` 与图片说明的文件树。
- **留白型例外写入方法论**：明确 LONELINESS 方案一以「空旷/缺席」为主角的非常态构图边界——文字仍是唯一且最清晰的语义锚点，其他命题仍遵循文字占画面 50% 以上的常态；SKILL.md 与英文隐喻笔记本同步说明。
- **中文提示词工具箱补全 AI 模型 caveat**：移植语言无关的技术前提（模型是在画字不是排字、字体名要配质感描述、逐字核对、真实字体合成兜底），英文提示词工具箱与中文版保护强度对齐。
- **成长机制英文版补案例**：`references/english-evolution.md` 新增真实 Overthrow 案例指针，指向 `examples/english/LOVE.md` 的 *What changed vs. the original five schemes*。
- **平台兼容表**：移除易误读的国别括注，改为诚实的参考性说明；补充归档现状说明（早期中文海报与现提示词可能存在画幅/细节差异）。

### 已知未修项（如实记录）

- 23 个概念方案（中文「孤独」5 案 + 英文 18 案）尚未生成海报；展页与 README 均明确标注，不以占位图冒充成品。
- 部分早期中文海报（2026-06 生成）与其提示词的画幅或细节并非一一对应，个别图形还有多字/走形现象；本次不重绘既有作品，在 README「Notes on the archive」中如实说明，并建议再发布前按准确性标准复核或重绘。

## v1.1.0 — 2026-12-07

依据全库深度评审（REVIEW-REPORT）完成系统性修复。

### 致命项修复

- **License 矛盾**：README 文件树中 `LICENSE # Apache 2.0` 更正为 `MIT`，与 LICENSE 文件及 README 底部声明统一（F1）。
- **「孤独」示例重制**：旧版五方案（极小文字+人形剪影+90% 留白）与 SKILL.md 底线（文字占 50% 以上、场景/人物不得抢主导）直接冲突，且五方案手法雷同、无字形设计。全部重制为五个视觉语言互不重复的方案，文字均为画面绝对主角，字形本身承载隐喻，并各附可直接使用的生成提示词（F2、S3）。
- **README 文件树失真**：`examples/` 结构描述更正为实际扁平文件结构，并补充 `images/zh/`、`english-evolution.md`、`CHANGELOG.md`（F3）。
- **Evolution Engine 英文缺口**：新增 `references/english-evolution.md`——成长机制英文版，反馈信号与诊断表针对英文生图场景（拼写、大小写、字距、字重）；SKILL.md、README 同步引用（F4a）。
- **展示图自托管**：README 中文 showcase 的 7 张第三方外链图片（platform-outputs.agnes-ai.space）全部下载至 `examples/images/zh/` 并改用仓库内相对路径，消除外链失效风险（F4b）。

### 严重项修复

- **持久记忆依赖声明**：`evolution.md`、`english-evolution.md`、SKILL.md、README 均明确声明——偏好学习在单次对话内生效；跨会话积累依赖宿主平台的持久记忆能力，skill 本身不带存储层（S1）。
- **三重论证去重**：「禁止性约束分类」论证收敛至 `UPGRADE-NOTES.md` 第五节作为唯一真源；`prompt-templates.md` 与 `english-prompt-templates.md` 改为简短指引+引用（S2、R6）。
- **中文示例补生成提示词**：爱情/幸福/欲望/奋斗四词 20 个方案各附「生成提示词」代码块，与英文示例体裁对齐，复制即用（S4）。
- **校对**：`evolution.md` 中混入的英文单词 "historically" 改为中文（S5）。
- **加载策略**：SKILL.md「参考资源」改为按需加载指引——每个文件标明触发分支，中英文资源不同时预载，缓解上下文开销（S6）。

### 建议项修复

- **平台兼容表述**：改为诚实分级——核心机制（任何 markdown-skill agent）为 ✅，具体平台为 🔧 社区报告路径、未逐一复验（R2）。
- **迭代案例指针**：`evolution.md` 增加对 `examples/english/LOVE.md`「What changed」迭代记录的引用，作为推翻重来的真实案例（R3）。
- **中英转译差异说明**：SKILL.md 声明中英隐喻笔记本对重合词条的措辞差异是语言特异性设计，非疏漏（R4）。
- **模板归属澄清**：Credits 明确模板 B 源自小小东、模板 A 的 14 条规则源自"你说的完全正确"扩展版并由本仓库作者重新蒸馏（R5）。

### 已知未修项

- `references/english-prompt-templates.md` 体量仍大（约 2.2 万字符）。已通过 SKILL.md 按需加载指引缓解；进一步压缩需重写模板正文，留待后续版本。
