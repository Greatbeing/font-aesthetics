# 《font-aesthetics》深度评审报告

> **评审对象**：`Greatbeing/font-aesthetics`（本地快照 commit `e4d3730`）
> **评审日期**：2026-12-07
> **评审范围**：`SKILL.md`、`README.md`、`UPGRADE-NOTES.md`、`references/` 下 5 个文件、`examples/` 下 5 个中文方案、`examples/english/` 下 5 个英文方案及 `images/README.md`、`LICENSE`、`.gitignore`、8 张 PNG 示例图。
> **方法**：逐文件通读；对 19 个 Markdown 文件中的 18 个正文文件做字符/汉字统计并估算 token（`images/README.md` 另计）；查看示例 PNG；核对文档声明与仓库实际结构。未运行生图模型，因此不对“某个模型能否稳定出图”做因果结论，只评审文档、方法、资产与规则的一致性。
> **限制**：本地 `.git` 只有一次 clone 记录（`e4d3730`），无法验证上游提交历史与 tag；token 数为估算值（汉字≈1 token，英文≈4 字符/token，误差约 ±15%）。

---

## 0. 总评

### 0.1 总评分表

| 维度 | 权重 | 得分（10 分制） | 一句话判断 |
|---|---:|---:|---|
| a. 设计哲学与方法论质量 | 20% | 8.0 | 人格塑造与英文隐喻方法论优秀，但“0 禁止”叙事不实，50% 规则过刚 |
| b. Skill 架构与 token 开销 | 15% | 6.0 | 渐进加载理念正确，但缺少加载协议与预算；英文全量参考约 1.24 万 tokens |
| c. 提示词模板质量 | 15% | 7.0 | 约束有效，但有冗余、互相矛盾之处；“约 5000 字”与实际不符 |
| d. 中英文双语一致性 | 15% | 6.0 | 英文是增强版，中文缺字形工具箱、拼写核对与模型 caveat，二者不等价 |
| e. 自进化机制 | 15% | 3.0 | 只有叙事，没有持久化、计数与反馈采集；核心差异化未交付 |
| f. 示例质量 | 10% | 6.0 | 视觉水准高，但五方案同质化、不可复现，并多次违反自身硬规则 |
| g. 工程规范 | 10% | 4.5 | Apache/MIT 冲突、文件树与资产说明错误、无 changelog/version |
| **合计** | **100%** | **6.0** | **C+：可作灵感与方法论文本，不宜按“自学习生产级 Skill”直接采用** |

### 0.2 一句话结论

这是一个“文笔与审美判断明显高于工程完成度”的 Skill：人格与英文方法论是真正的长板，但“自进化”是空头承诺，中英文是两套不等价的能力，示例反复违反自己的硬规则，README 的文件树、许可证与资产说明多处失真。**综合 6.0/10。**

### 0.3 亮点与短板

**亮点**

1. **人格鲜明**：不是“乐于助人的助手”，而是“给词语造像的视觉艺术家”。`SKILL.md:14-20` 的自我定义、`SKILL.md:26-31` 的六条审美信仰，构成了统一、可记忆的价值系统。
2. **禁止性约束的三层分类**：`UPGRADE-NOTES.md:84-91` 把“反惯性禁止 / 质量底线禁止 / 审美自尊禁止 / 流程性禁止”区分开来，这是全仓库最好的概念贡献——既避免过度约束，又保留对模型已知弱点的防御。
3. **英文隐喻方法论扎实**：`english-metaphor-mapping.md:44-57` 的六步判断、盲测、拉丁字母工具箱；`english-metaphor-mapping.md:59-66` 的 surface vs. deep 对照；`english-prompt-templates.md:24-33` 的 AI 生图 caveat 与合成 fallback，都是可教学、可执行的。
4. **示例视觉水准高**：英文 LONELINESS、HAPPINESS、DESIRE、STRUGGLE 四组方案展示了真正的字体设计思维（detached dot、rising baseline、hollow counters、broken baseline 等），不是“给词配图”。
5. **核心 SKILL 精简**：常驻人格层约 3.4k tokens，对一个纯 Markdown Skill 来说是可控的；渐进式加载的方向正确。

**短板**

1. **“自进化”没有实现**：`README.md:4` 的 `Evolving-Self-Learning` 徽章、`README.md:66-84` 的 `Long Memory` 与“3 次成功 / 2 次拒绝”阈值，在 `evolution.md` 中只有散文，没有存储、计数、反馈采集或跨会话机制。这是**致命**的。
2. **中英文不等价**：英文侧有 22 词隐喻库、字母工具箱、拼写绝对规则、AI caveat、合成 fallback；中文侧只有 19 词答案表，没有汉字/偏旁工具箱，没有拼写核对协议，没有模型 caveat。中文用户拿到的是更弱的一套。
3. **示例与规则冲突**：`欲望` 方案四使用二维码（`SKILL.md:132` 明令禁止）；`幸福` 方案四加入“囍”（该文件开头声明“只出现幸福二字”）；LOVE 英雄方案用一颗心替代 O（`SKILL.md:85,130` 要求英文拼写正确、每个字母都在）；LONELINESS 英雄方案文字只占画面约 10%（`SKILL.md:91` 要求 50% 以上）。
4. **工程元数据失真**：README 文件树写 `LICENSE # Apache 2.0`（`README.md:238`），实际 `LICENSE:1` 是 MIT，README 自己的 License 段也写 MIT（`README.md:291`）；文件树列出的 `examples/01-奋斗/` 等目录并不存在，实际是扁平 `.md` 文件。
5. **示例不可复现**：只有 `LOVE.md` 含生成提示词；其余 4 个英文示例和全部 5 个中文示例都只有描述与图片链接，没有 prompt、参数、随机种子、画幅或负面提示词。作为“提示词 Skill”的示例，这是结构性缺失。

---

## 1. 评审范围与文件清单

### 1.1 文件清单与规模

仓库是纯 Markdown 项目（无代码），共 19 个 Markdown 文件、8 张 PNG、1 个 LICENSE、1 个 `.gitignore`。18 个正文 Markdown 文件合计 **2,007 行、107,639 字符**，按估算约 **3.8 万 tokens**；`examples/english/images/README.md` 另 11 行、676 字节（约 200 tokens）。PNG 合计约 **13.8 MB**。

| 类别 | 文件 | 行数 | 角色 |
|---|---|---:|---|
| 核心 | `SKILL.md` | 145 | 人格、流程、底线、资源索引 |
| 人类文档 | `README.md` | 297 | 项目说明、展示、安装 |
| 设计说明 | `UPGRADE-NOTES.md` | 117 | v1→v2→融合版的设计哲学 |
| 中文参考 | `references/metaphor-mapping.md` | 51 | 19 词隐喻表、判断流程、情绪→风格 |
| 中文参考 | `references/prompt-templates.md` | 175 | 模板 A/B、选择指南、模型适配 |
| 中文参考 | `references/evolution.md` | 92 | 反馈、诊断、节奏、记忆、成长 |
| 英文参考 | `references/english-metaphor-mapping.md` | 99 | 22 词、拉丁字母工具箱、盲测 |
| 英文参考 | `references/english-prompt-templates.md` | 236 | 英文模板 A/B、拼写规则、AI caveat |
| 中文示例 | `examples/爱情_字体美学五方案.md` | 85 | 5 方案 + 图 |
| 中文示例 | `examples/幸福_字体美学五方案.md` | 85 | 5 方案 + 图 |
| 中文示例 | `examples/欲望_字体美学五方案.md` | 85 | 5 方案 + 图 |
| 中文示例 | `examples/奋斗_字体美学五方案.md` | 85 | 5 方案 + 图 |
| 中文示例 | `examples/孤独_字体美学五方案.md` | 54 | 5 方案（精简格式，v4） |
| 英文示例 | `examples/english/LOVE.md` | 117 | 5 方案 + prompt，3 张图 |
| 英文示例 | `examples/english/HAPPINESS.md` | 71 | 5 方案，无 prompt |
| 英文示例 | `examples/english/DESIRE.md` | 71 | 5 方案，无 prompt |
| 英文示例 | `examples/english/STRUGGLE.md` | 71 | 5 方案，无 prompt |
| 英文示例 | `examples/english/LONELINESS.md` | 71 | 5 方案，无 prompt |
| 资产说明 | `examples/english/images/README.md` | 11 | 8 张 PNG 的说明 |

### 1.2 评审边界

- 本报告评的是**文档、方法论、示例与工程元数据**，不是模型能力评测。示例图是否“好看”是主观判断；但示例是否**兑现 Skill 自己写下的规则**，是可客观核对的。
- 未运行 git/node，不验证上游 tag、CI、链接可达性；对平台兼容性的判断基于仓库内声明与常见目录约定，标注为“需核实”。
- token 数为静态估算，用于比较文件之间的相对开销，不作为精确计费依据。

---

## 2. 设计哲学与方法论质量（维度 a）

### 2.1 人格驱动：方向正确，长板明显

`SKILL.md:14-20` 的人格定义是全文最有力量的部分：

> “你深信文字不是信息的载体，文字是视觉的主体、隐喻的肉身。你的工作是给词语造像——不是给词语配图，不是给词语做装饰，而是让词语的灵魂通过字形本身显形。”

这段话把 Skill 从“提示词模板”提升为“审美主体”。六条信仰（`SKILL.md:26-31`）——“文字是主角 / 深即美 / 一词一命 / 克制即力量 / 字形即语言 / 永远在生长”——彼此支撑，覆盖了价值观、方法、风格与成长，结构完整。`SKILL.md:126-133` 的“底线”也具体：文字太小、场景抢戏、默认字体、错字、廉价 3D、霓虹、PPT/Canva 感、水印/二维码、低清晰度。这些不是抽象口号，而是可检查的失败模式。

`UPGRADE-NOTES.md:84-91` 的三层分类是真正的洞察：

| 层次 | 位置 | 作用 | 评价 |
|---|---|---|---|
| 反惯性禁止 | prompt-templates 模板 A/B | 打破模型默认的“安全但平庸” | 必要 |
| 质量底线禁止 | 模板 A 第十三条 | 防御已知失败模式 | 必要 |
| 审美自尊禁止 | SKILL.md “你的底线” | 定义“我接受什么” | 保留但克制 |
| 流程性禁止 | 已删除的 Step 3.5 | 用检查清单替代专家判断 | 有害 |

这个区分解释了为什么“禁止”不总是坏事：关键不在数量，而在**禁止服务于谁**——是给画布的防御，还是给画家的枷锁。这个观点比大多数 Skill 设计文档更成熟。

### 2.2 “0 禁止”的叙事裂缝

但这句实证声明至少是**表述不严谨**的。`UPGRADE-NOTES.md:32` 写：

> “v2 删除了所有否定性限制（SKILL.md 中‘禁止’出现 0 次）”

如果它描述的是当前 `SKILL.md`，实际 `:135` 至少两次出现“禁止”：

> “提示词模板中的**禁止**（如模板 A 第十三条）是给你使用的画布（AI 图像模型）的……同时用精准**禁止**防御画布的已知弱点。”

如果它只描述历史 v2，文档也没有说明当前融合版已重新引入“禁止”，读者会误把它当成现状。更重要的是，`SKILL.md:126-133` 的“你的底线”本身就是一份 8 条否定清单：文字太小、场景抢戏、同一种风格、默认字体、错字、廉价 3D/霓虹、水印/二维码、低清晰度。把它们命名为“审美自尊”而不是“规则”，是修辞上的重新框定；对 LLM 的行为影响仍然是约束。`UPGRADE-NOTES.md:88` 后来也承认“审美自尊禁止……保留，少而精”，这其实已经推翻了 `:32` 的“0 次”说法。

这不是致命问题，但它削弱了全文的核心论证：**“人格驱动”不是“没有规则”，而是“规则被内化为人格”**。文档应该诚实地写成后者，而不是用一个可被 grep 证伪的“0 次”来制造范式革命的戏剧性。

### 2.3 “专家直觉”不可操作

人格驱动最容易被高估的地方，是把关键判断交给“直觉”而不给触发器。文中反复出现：

- `SKILL.md:18`：“你会根据当前使用的图像生成模型的文字能力，自主选择最合适的策略……你是专家，你知道不同模型擅长什么、不擅长什么。”
- `SKILL.md:73`：“当用户描述的风格有多种可能解读时，你会先问清楚再动手……专家会在 brief 模糊时主动确认。”
- `references/evolution.md:24`：“你不会每次都机械地问三个维度。你会像任何敏感的艺术家一样，从用户的语气中感受哪个维度最需要关注。”
- `references/evolution.md:28`：“你会像老中医一样，从用户的反馈信号中直觉地判断根因。”

这些句子读起来很美，但没有回答三个工程问题：

1. Agent 如何知道“当前使用的模型”是哪一个、文字能力处于哪一档？参考文件只给了三档静态表（`prompt-templates.md:158-175`），没有检测方法、测试 prompt 或失败判据。
2. “brief 模糊”的触发条件是什么？是用户没说风格、说了多义词、还是缺少画幅？没有清单，Agent 只能凭感觉。
3. “从语气中感受反馈”如何区分“还行”是客气还是满意？没有显式提问、评分锚点或信号词典。README 自己在 `README.md:221` 说“After each generation, answer one question”，但 `evolution.md:24` 又说“不会每次都机械地问三个维度”——二者没有统一。

人格驱动可以保留，但需要把“专家判断”拆成**可观察的触发条件 + 可执行的默认动作**。否则它只是把规则清单换成了“请像专家一样”的祈使句。

### 2.4 隐喻转译：中文是答案表，英文是方法

中文隐喻笔记本（`references/metaphor-mapping.md:9-29`）是一张 19 词的“表层联想 / 深层隐喻 / 视觉方向”表。它有用，但本质是**答案表**，不是方法：

- 每个词只有一行，深层隐喻是结论，不是推导过程。
- 没有汉字/偏旁/部件工具箱。英文文件 `english-metaphor-mapping.md:7` 明确说：“A Chinese character carries meaning inside its strokes, radicals and components — it can be decomposed, and the decomposition itself is the metaphor.” 但中文侧完全没有对应的“字形成分工具箱”。这是全仓库最讽刺的缺口：英文作者知道汉字可以拆，中文方法却没有拆。
- 中文示例因此更多是“用物件拼成字”（丝带、水彩、脸、星星、墨；饭菜、剪纸、霓虹），而不是“让字形本身变形/分解/生长”。这不是说物件拼字不合法，但它更接近“文字形状的插图”，而不是“字形即语言”。
- 表里没有 `幸福` 和 `奋斗`，而这两个词正是中文示例中较弱的两个；至少从文档看，示例词与笔记本覆盖不完整，方案也更依赖表层场景。

英文侧则明显更成熟：

- `english-metaphor-mapping.md:44-57` 的六步流程，特别是第 3 问“what happens to the letterform?”——把“力”落到字形上，而不是背景上。
- `english-metaphor-mapping.md:56` 的盲测：“describe the poster to someone who cannot see it and has not heard the word. If they feel the emotion anyway, the metaphor works.” 这是一个可操作的验收标准。
- `english-metaphor-mapping.md:57` 的字母工具箱（O/I/S/A/V/M/W/X/T/H），把抽象字母变成可用的形式资源。
- `english-metaphor-mapping.md:59-66` 的 surface vs. deep 对照，直接给出“去掉词，图还成立吗”的测试。

这是中文侧应该补的课：不是再写 19 条更漂亮的答案，而是给一套“汉字怎么拆、力怎么落到笔画、怎么盲测”的方法。

### 2.5 “情绪 → 风格”表是陈词滥调生成器

`references/metaphor-mapping.md:40-51` 把“温柔→日本平面、冷峻→瑞士网格、危险→构成主义、孤独→极简留白、压迫→纪念碑式、希望→光源式、诗意→书法融合、荒诞→超现实、崇高→垂直大尺度、欲望→中心引力/镜面”直接映射。英文侧 `english-metaphor-mapping.md:74-89` 也类似，只是多了字体类别。

这张表作为“灵感起点”没问题，但它很容易变成**高级感模板**：温柔就用米白+日本平面，冷峻就用黑白+瑞士网格，欲望就用深红+暗金。示例正好印证了这种可预测性：`幸福` 是暖色日常，`欲望` 是红/金/黑，`孤独` 是白/黑+大留白。Skill 一方面说“不要所有词都做成同一种设计”，另一方面给出一张“情绪→风格”的查表，二者存在张力。建议把表改成“问题”而不是“答案”：例如“这个词的力是吸引还是排斥？它作用于空间、时间、关系还是自我？如果去掉背景，字形还剩下什么？”——让 Agent 推导，而不是套用。

### 2.6 视觉层级：“50% 以上”是错误精度

三层级模型本身很好（`SKILL.md:89-93`；`prompt-templates.md:34-37`）：

1. 目标文字（第一层）
2. 核心隐喻元素（第二层）
3. 背景/氛围/纹理（第三层）

“第一眼看到文字 → 第二眼理解隐喻 → 第三眼感受高级审美”（`SKILL.md:97`）也是一个极好的验收句。但“文字占画面 50% 以上”（`SKILL.md:91`、`README.md:42`、`prompt-templates.md:64`、`english-prompt-templates.md:115`）是把“视觉主导”偷换成了“面积占比”。

反例就在仓库里：`LONELINESS.png` 的英雄方案把词放得很小，画面约 90% 是空白，文字面积远低于 50%，但它是全套示例中最准确、最有记忆点的作品之一。`LONELINESS.md:8-15` 明确说“The word occupies perhaps a tenth of the frame. The rest is nothing. The emptiness is not the background of the image; it *is* the image.” 这与 `SKILL.md:126` 的底线“文字太小——主角不能被埋没”直接冲突。

正确的规则应该是：

> 文字必须是画面的**视觉主导**；如果它很小，小本身必须是隐喻，且画面中不能有与其竞争的第二元素。用缩略图测试、眯眼测试、去掉文字测试来验证主导性，而不是用面积百分比。

这条规则如果不改，Skill 会在“极简/留白/孤独/沉默”类词上自我矛盾：要么违反 50%，要么放弃最好的构图。

### 2.7 评分与判断

**a. 设计哲学与方法论：8.0/10。** 人格与英文方法论是 8.5–9 的水平；但“0 禁止”的可证伪错误、50% 规则与旗舰示例的冲突、中文侧缺失字形工具箱，把它拉回到 8.0。它的思想值得借鉴，但不能照单全收。

## 3. Skill 架构与 token 开销（维度 b）

### 3.1 渐进式加载：理念正确，协议缺失

README 宣称“three-layer progressive loading architecture”（`README.md:60`），方向是对的：`SKILL.md` 常驻，references 按需读取，examples 作为参考。但仓库里没有真正的“层”定义：

- 没有说明 L0/L1/L2 分别是什么文件、在什么条件下加载、加载后预算是多少。
- 没有“只读某一节”的锚点或目录。`english-prompt-templates.md` 是一个 5.7k tokens 的单文件，用户只要一个英文词，也可能整份加载。
- `SKILL.md:48` 说“需要灵感时，你会自然地翻阅你的隐喻笔记本”，`SKILL.md:103` 说模型适配记录在 prompt-templates，`SKILL.md:120` 说进化机制在 evolution——都是“需要时读”，但没有“何时算需要”的判据。
- 示例没有被纳入加载协议：`SKILL.md:137-145` 只列了英文示例，没有列中文示例；README 才有链接。中文 Agent 可能永远不知道 `examples/` 里有五组中文方案。

结果：所谓“渐进式”只做到**文件级拆分**，没有做到**章节级/任务级加载**。这在 token 上是有代价的（见 3.2–3.3）。

### 3.2 实际字符数与 token 估算

统计口径：字符数含 Markdown 标记与空格；汉字数为 CJK 统一表意文字数量；token 为估算（汉字≈1，英文≈4 字符/token，混合文本按比例折算），保留到百位，误差约 ±15%。

| 文件 | 行数 | 字符数 | 汉字数 | 约 tokens | 加载角色 |
|---|---:|---:|---:|---:|---|
| `SKILL.md` | 145 | 4,734 | 2,862 | ~3,400 | 常驻人格层 |
| `README.md` | 297 | 11,404 | 128 | ~2,900 | 人类文档，通常不入上下文 |
| `UPGRADE-NOTES.md` | 117 | 3,454 | 1,960 | ~2,400 | 设计说明，通常不入上下文 |
| `references/metaphor-mapping.md` | 51 | 1,938 | 1,114 | ~1,400 | 中文隐喻参考 |
| `references/prompt-templates.md` | 175 | 4,435 | 3,141 | ~3,500 | 中文模板 |
| `references/evolution.md` | 92 | 2,106 | 1,447 | ~1,600 | 中文进化参考 |
| `references/english-metaphor-mapping.md` | 99 | 13,267 | 0 | ~3,300 | 英文隐喻参考 |
| `references/english-prompt-templates.md` | 236 | 22,774 | 0 | ~5,700 | 英文模板 |
| `examples/爱情_字体美学五方案.md` | 85 | 2,298 | 857 | ~1,300 | 中文示例 |
| `examples/幸福_字体美学五方案.md` | 85 | 2,091 | 686 | ~1,100 | 中文示例 |
| `examples/欲望_字体美学五方案.md` | 85 | 2,240 | 798 | ~1,200 | 中文示例 |
| `examples/奋斗_字体美学五方案.md` | 85 | 2,302 | 876 | ~1,300 | 中文示例 |
| `examples/孤独_字体美学五方案.md` | 54 | 1,273 | 365 | ~600 | 中文示例（v4） |
| `examples/english/LOVE.md` | 117 | 9,942 | 0 | ~2,500 | 英文示例 + prompt |
| `examples/english/HAPPINESS.md` | 71 | 5,328 | 0 | ~1,300 | 英文示例 |
| `examples/english/DESIRE.md` | 71 | 5,580 | 0 | ~1,400 | 英文示例 |
| `examples/english/STRUGGLE.md` | 71 | 6,065 | 0 | ~1,500 | 英文示例 |
| `examples/english/LONELINESS.md` | 71 | 6,408 | 0 | ~1,600 | 英文示例 |
| **合计** | **2,007** | **107,639** | — | **~38,000** | — |

> `examples/english/images/README.md` 11 行、676 字节（约 200 tokens）未计入上表；计入后全仓 19 个 Markdown 文件合计 **2,018 行、108,315 字符、约 38.2k tokens**。

关键派生数字：

- **常驻成本**：`SKILL.md` 约 3.4k tokens，可接受。
- **中文参考全量**：SKILL + metaphor + prompt + evolution ≈ **9.9k tokens**；若再加一个中文示例 ≈ **11.2k**。
- **英文参考全量**：SKILL + english-metaphor + english-prompt ≈ **12.4k tokens**；若再加 `LOVE.md` ≈ **14.9k**。
- **最低英文路径**：SKILL + english-prompt ≈ **9.1k tokens**，已经超过 README 所说的“8000 tokens 太长”。
- **示例全量**：10 个示例文档合计约 **13.8k tokens**。

这不是说 Agent 每次都会全量加载；但它说明**仓库没有给出任何防止全量加载的协议**，而最坏情况比它所批评的原文章更贵。

### 3.3 “8000 tokens 太长”的论证自我反噬

`README.md:52-56` 写：

> “8000+ words of GPT-Image2 prompts… No agent can load 8000 tokens of fixed text and stay responsive.”

这里有两个问题：

1. **单位混用**：原文是“8000+ words”（或 8000+ 字），README 转述成“8000 tokens”。英文 8000 words 约 10k–11k tokens，中文 8000 字约 8k tokens；不是同一个量。
2. **自身超标**：最低英文路径已经约 9.1k tokens，全量英文参考约 12.4k；中文全量参考约 9.9k。Skill 用“8000 tokens 没人扛得住”作为立论，但自己的英文工作流比 8000 更重。

更具体的失实：`references/prompt-templates.md:24` 写“模板 A：作者版（约 5000 字）”。实际模板 A 代码块（29–91 行）为 **1,873 字符**，整个 `prompt-templates.md` 也只有 **4,435 字符**。无论“字”指字符还是 token，都不可能达到 5000 字；这是 2.5–3 倍的夸大。英文模板 A 为 7,557 字符（约 1.9k tokens），模板 B 为 4,989 字符（约 1.2k tokens），也没有 5000 字。

结论：token 开销不是“不可接受”，但**论证不诚实**，且缺少预算与拆分方案。建议在 SKILL 中明确：

- L0 常驻：SKILL 3.4k；
- L1 任务参考：只加载目标语言的一个模板文件（中文 3.5k / 英文 5.7k）；
- L2 深度参考：仅在需要时加载隐喻笔记本；
- L3 示例：仅在用户要求参考风格时加载一个示例；
- 给出每层 token 上限与“不要全量加载”的硬指令。

### 3.4 Frontmatter、发现性与文件组织

`SKILL.md:1-8` 的 frontmatter 只有 `name` 与 `description`：

- **description 是中文的**，英文触发词只有 `typographic poster` 一个；没有 `font aesthetics`、`font art`、`type poster`、`word art` 等。一个英文用户说“make a font aesthetics image”时，能否触发这个 Skill 是不确定的。Skill 名称是英文，描述却是中文，这是发现性上的错配。
- **没有 `version`**：无法判断安装的是哪一版，也无法做升级迁移。
- **没有 `license`**：与仓库 LICENSE 不一致的风险（见 8.1）。
- **没有模型/工具假设**：Skill 依赖 Agent 能读多个 reference、能查看生成图并核对拼写；README 却声称“Any markdown-skill agent”兼容。纯文本 Agent 无法完成英文 caveat 要求的“letter by letter”核对。
- **没有“何时不要用”**：缺少 limitations、失败模式、成本提示。

文件组织上：

- `references/` 按语言拆成两套，英文侧有 5 个能力（隐喻、字母工具箱、拼写、caveat、模型 fallback），中文侧只有 3 个（隐喻、模板、进化），结构不对称。
- `examples/` 是扁平文件，没有 `examples/README.md`；README 文件树却画成 5 个编号目录（见 8.2）。
- 中文示例没有在 `SKILL.md:137-145` 的资源列表中出现；英文示例出现了。这是“英文优先”的结构性信号。

### 3.5 评分与判断

**b. Skill 架构与 token 开销：6.0/10。** 分层思想正确，SKILL 精简；但缺少加载协议、预算、章节锚点，英文全量成本超过其批评的对象，frontmatter 也不支持双语发现。属于“理念 8 分、落地 5 分”的维度。

---

## 4. 提示词模板质量（维度 c）

### 4.1 模板 A：强约束，但过度与不可执行并存

**有效的部分**

- `prompt-templates.md:29` 开篇就把“文字是绝对主体”说透：不是漂亮背景、不是普通海报，文字必须第一眼被看到、被读懂、被感受到。这是全模板的“宪法”。
- `:31-37` 的文字突出与三层级，具体可检查。
- `:39-48` “先理解文字，再生成画面”，并给出自由/欲望/孤独/焦虑/时间的反例，能有效阻止“蓝天飞鸟”“红色火焰”“一个人”这类表层联想。
- `:49-54` 字形体现隐喻、1–2 个精准元素、元素越多不等于隐喻越准。
- `:59-61` 高级感来源（准确隐喻、强层级、克制元素、成熟色彩、精致字体、有意识留白）与反例（堆元素、过度发光、廉价金属、俗气霓虹、AI 随机纹理）都很清楚。
- `:89-90` “第一眼看到文字，第二眼理解隐喻，第三眼感受高级审美”是很好的验收句。

**问题**

1. **“50% 以上”是错误精度**（`:64`）。见 2.6。它把视觉主导简化为面积，直接与 LONELINESS 英雄方案冲突。
2. **“禁止默认字体”不可执行**（`:87`）。英文 caveat 自己说“image models do not set type — they paint it”（`english-prompt-templates.md:28`）。对图像模型说“不要默认字体”没有可操作含义；模型没有字体库。中文模板没有这个 caveat，用户会误以为可以选字体。
3. **否定清单过长，可能产生防御性行为**。`:87` 一口气列了 14 项禁止（文字太小、不突出、默认字体、错字乱码、水印签名、随机堆砌、风格千篇一律、廉价 3D、俗气霓虹、PPT 封面、Canva 模板、淘宝广告风、儿童插画风、低清晰度）。`UPGRADE-NOTES.md:71-78` 自己警告“流程性禁止会压缩创造空间、产生防御性人格”；模板里的长否定清单虽然不是流程，但同样是高认知负荷。
4. **“检查拼写”说错了对象**。`:90` 的“第一眼看到文字……”是给模型的；但拼写核对需要 Agent 在生成后看图逐字检查。英文模板在 prompt 内写“Check the spelling letter by letter before finishing”（`english-prompt-templates.md:78`），这是对没有拼写检查器的图像模型下的命令；真正有效的检查在生成之后（`english-prompt-templates.md:32` 说对了）。中文模板则既没有 prompt 内检查，也没有生成后检查。
5. **缺少输出契约**：没有默认画幅、分辨率、文字数量上限、失败重试次数。对“文字准确”这种硬要求，应该给出重试/降级策略；中文侧没有，英文侧只在 caveat 里有 fallback。
6. **风格列表与“不预设固定风格”自相矛盾**：`:56-57` 说“不固定风格”，紧接着列出一组可选风格；`:66-72` 又给出确定性的画幅映射。列表本身没问题，但语气应该从“规则”改为“候选”，并说明冲突时如何选。

### 4.2 模板 B：风格鲜明，但与 A/示例冲突

**有效的部分**

- `:100` 把任务定义为“基于词语含义自动构建视觉隐喻”的高级概念海报，而不是字效海报；这个定位准确。
- `:102-110` 的分析与构图原则很实用：大字号骨架、图像元素与文字发生关系（站字前/嵌入字中/切割字形/借字空间叙事）、元素极少、三层视觉、留白聪明。
- `:112-118` “单一强画面”“尺度反差/方向/距离/遮挡/动作瞬间”“隐喻但不晦涩”“会心一击”“冲突词用对立元素，诗意词用含蓄策略”——这些是可执行的 art direction。
- `:120-127` 的拼贴/丝网/石版/版画质感、颗粒/纸张/印刷噪点，风格统一，适合社交媒体与展览。
- `:129-130` “不机械重复模板”与“任何视觉元素必须服务词语表达”是好的收尾。

**问题**

1. **“高饱和主背景配大面积浅色文字”（`:121`）是固定风格**，与 A 的“不固定风格”、Skill 的“一词一命”冲突。不是所有词都适合高饱和背景：死亡、沉默、孤独、悲伤可能需要低饱和/留白。模板 B 应该写成“如果词的力是外向/传播性的，可用高饱和；如果是内向/克制的，用低饱和”，而不是无条件规定。
2. **“英文保留原文确保字形强烈”（`:124`）没有拼写要求**。保留原文不等于拼写正确；中文模板 A 也只说“英文必须可读”（`:50`），而 SKILL 的底线是“英文必须拼写正确”（`SKILL.md:85`）。这是规则降级。
3. **“可在克制位置加入一句小型辅助短句”（`:124`）与“只出现目标词/无其他文字”冲突**。英文 caveat 说“Keep the poster to one word”（`english-prompt-templates.md:30`），英文示例开头也说“Each image shows only the word … no other text”（如 `HAPPINESS.md:4`）。模板 B 却允许辅助短句。到底允许不允许？没有优先级。
4. **用户输入字段“禁用元素”（`:136`）把审美判断外包给用户**。Skill 的人格是“专家，不是执行者”；让用户填“禁用元素”可以，但应该说明这是可选项，且 Agent 有权提出反建议。
5. **缺少画幅/比例指导**。B 强调海报感，却没有像 A 那样的画幅映射；示例里也没有统一比例。对“海报”类输出，这是实用缺口。

### 4.3 A/B 关系：两套模板，不是两种模式

`prompt-templates.md:141-150` 的选择指南是“场景→模板”的简单表：字体实验/品牌/艺术海报→A；社交媒体/概念海报/展览→B；自适应画幅/丰富材质→A；极简构图/印刷质感→B；字体设计感→A；视觉双关→B。这有用，但没有回答**冲突时怎么办**：

| 冲突点 | 模板 A | 模板 B | 混用后果 |
|---|---|---|---|
| 风格 | 不固定，按词义自适应 | 高饱和主背景 + 浅色文字 | 可能产出“高饱和但不符合词义”的海报 |
| 文字面积 | 50% 以上 | 极简留白、元素极少 | 50% 与大面积留白难同时满足 |
| 文字数量 | 以目标字词为核心 | 允许一句辅助短句 | 与“只出现目标词”冲突 |
| 拼写 | 中文版只说“英文可读” | 只说“保留原文” | 英文拼写标准被稀释 |
| 材质 | 纸/墨/金属/石/玻璃/丝绸/液体/烟雾/数字网格… | 拼贴/丝网/石版/版画/颗粒 | 混用可能变成“材质堆砌”，违反克制 |
| 模型适配 | 三档静态表 | 同左，无 fallback | 弱文字模型无明确降级路径 |

建议把“选择指南”升级为**决策树 + 冲突优先级**：先定“词的力”（吸引/排斥/压迫/释放/溶解/凝固），再定“字形装置”，再定“风格/材质/画幅”，最后用模板 A 的深度约束或 B 的极简约束去执行；两者冲突时，以“字形装置是否成立”为最高优先级，而不是以模板条款为准。

### 4.4 冗余与自相矛盾清单

| 问题 | 证据 | 判断 |
|---|---|---|
| 层级重复 | `prompt-templates.md:29` 开篇讲文字主导；`:31-37` 再讲一次；`:63-64` 再讲构图与 50% | 强调可以，但可压缩 |
| 质量重复 | `:59-61` 高级感标准；`:83-84` 完成度标准；`:87` 禁止清单 | 三处语义重叠 |
| 英文 caveat/拼写提醒在 5 处重复 | `english-prompt-templates.md:24-33`、`:39-41`、`:143`、`:197`、`:236` | 至少可合并为 2 处：文件头 + 模板尾 |
| 拼写规则重复 | 同上，且 `:78` 与 `:155` 把“检查拼写”写进 prompt | 说错对象；应在 Agent 生成后执行 |
| “约 5000 字” | `prompt-templates.md:24` vs 实际 1,873 字符 | 事实错误 |
| “英文必须可读” | `prompt-templates.md:50` vs `SKILL.md:85` “英文必须拼写正确” | 标准降级 |
| “模板 B 原版” | `prompt-templates.md:95` “小小东原版” vs `README.md:60` “Not by copying” | 叙事矛盾（见 8.1） |
| 中文模板无 AI caveat | `prompt-templates.md` 全文 vs `english-prompt-templates.md:24-33` | 中文用户缺关键事实 |
| 英文 “one word” vs B 辅助短句 | `english-prompt-templates.md:30` vs `:179` | 规则冲突 |
| 英文 “four to eleven letters” | `english-prompt-templates.md:62` vs `:58` 的 NO/GO/ONE/END | 事实错误（见 5.4/9-S11） |

### 4.5 评分与判断

**c. 提示词模板质量：7.0/10。** 模板 A 是一份强力的“最大化字体设计”brief，模板 B 是一份强力的“极简图形海报”brief；单看各自都有效。扣分在于：两者没有被组织成一套有冲突优先级的系统；“5000 字”失实；拼写检查说错对象；中文侧缺少 caveat 与降级路径；英文侧 caveat/拼写重复过多，token 成本高。

## 5. 中英文双语支持的一致性（维度 d）

### 5.1 不是翻译，是两套不等价的能力

英文侧不是中文侧的翻译，而是**增强版**。逐项对照：

| 能力 | 中文侧 | 英文侧 | 判断 |
|---|---|---|---|
| 核心人格 | `SKILL.md` 中文，完整 | 没有英文 SKILL；英文用户需读中文 | 英文依赖中文核心 |
| 隐喻笔记本 | 19 词，词级答案表 | 22 词 + 六步流程 + 盲测 + surface/deep 测试 | 英文更强 |
| 字形工具箱 | 无 | 拉丁字母工具箱 O/I/S/A/V/M/W/X/T/H | 中文缺 |
| 模板 A | 14 条，1,873 字符 | 14 条 + 拼写段 + 拉丁字形段，7,557 字符 | 英文更强 |
| 模板 B | 7 条，998 字符 | 7 条 + case/字形/长度 + 输入字段，4,989 字符 | 英文更强 |
| 拼写协议 | 只说“英文必须可读” | “spelling is absolute” + 逐字核对 + 合成 fallback | 中文弱 |
| 模型 caveat | 无 | 详细 caveat + “模型不排字，只画字” + 合成建议 | 中文缺 |
| 模型适配 | 三档静态表 | 三档 + 明确 fallback | 英文更完整 |
| 示例 | 5 词，场景化，无 prompt | 5 词，字形化，仅 LOVE 有 prompt | 都不完整；英文更字体化 |
| Frontmatter | 中文触发词 | 英文参考未进入 description | 英文发现性差 |

结论：英文用户拿到的是“生产版”，中文用户拿到的是“宣言版”。如果 README 说“支持中文与英文”，那么两边的**方法严谨度**应该对等，而不是让中文用户靠人格感召、英文用户靠检查清单。

### 5.2 中文侧最该有却没有的东西：汉字/偏旁工具箱

`english-metaphor-mapping.md:7` 写得很清楚：

> “A Chinese character carries meaning inside its strokes, radicals and components — it can be decomposed, and the decomposition itself is the metaphor. A Latin letter carries no meaning inside itself. It is an abstract shape. So in English, metaphor is built from form, case, weight, spacing, rhythm and cultural association — from what happens *to* the letters, not from what is inside them.”

这段话同时说明了中文的优势和英文的劣势，但中文侧没有利用这个优势：

- `metaphor-mapping.md` 只有“词→隐喻→视觉方向”，没有“字→偏旁/部件→可变形装置”。
- `prompt-templates.md:49-50` 只说“可改变笔画比例、拉伸/压缩/断裂字形、笔画向某方向生长、负形图像、文字与图形嵌套、文字成为容器”，这是通用选项，不是汉字专用的拆解方法。
- 中文示例更多是“物件拼成字”（丝带、水彩、脸、星星、墨、饭菜、剪纸、霓虹），而不是“字的部件本身在说话”。例如“爱情”的五方案都在讲“两个东西合在一起”，但很少利用“爱”字中的“爫/冖/友”或“情”字中的“忄/青”做字形层面的隐喻。

这是全仓库最大的方法论缺口：**英文作者知道汉字可以拆，中文方法却没有拆。** 建议新增 `references/character-toolkit.md`，至少包括：

- 常用偏旁的意义倾向（氵/火/心/忄/讠/辶/门/囗/木/金/石/糸 等）；
- 左右/上下/包围结构的力的方向；
- 笔画断开、连接、重复、负形、镜像、填充、缺失的装置清单；
- 每个装置配一个“词→字→装置→画面”的示例；
- 与英文 letter toolkit 对称的“盲测”标准。

### 5.3 拼写与模型 caveat 的不对称

中文模板对英文拼写的要求是：

> `prompt-templates.md:50`：“中文必须准确，英文必须可读。”

英文模板是：

> `english-prompt-templates.md:39-41`：“Spelling is absolute… One wrong letter = failure… check the spelling letter by letter before anything else.”

SKILL 的底线又是：

> `SKILL.md:85`：“中文必须准确无错字，英文必须拼写正确。”

三处标准不一致：SKILL 最严（拼写正确），中文模板最松（可读），英文模板最严（绝对）。对中文用户来说，英文词只要“可读”就可能过关；这与“错一个字母就是失败”的英文标准冲突。更严重的是，中文模板完全没有英文 caveat：

- 没有“图像模型不排字、只画字”的提醒；
- 没有“命名字体只是风格提示”的提醒；
- 没有“拼写要逐字核对”的流程；
- 没有“模型多次失败就合成真实字体”的 fallback。

英文侧把这些问题讲透了（`english-prompt-templates.md:24-33`、`:236`），中文侧却假设“专家自然会”。这不是翻译差异，而是**能力差异**。

### 5.4 英文隐喻表的事实性错误

英文侧整体强，但细节有硬伤，影响“专家”可信度：

1. **GRIEF 没有 O**。`english-metaphor-mapping.md:34` 写“the counter of the O as an empty room”。GRIEF = G-R-I-E-F，没有 O。这个隐喻无法落到该词的字母上。
2. **LONGING 没有 U/C**。`:36` 写“Open counters (U, C, O)”。LONGING = L-O-N-G-I-N-G，有 O，没有 U/C。作为“通用开放字形”举例可以，但放在词条内会被误读为该词含有这些字母。
3. **LIFE 没有 descender**。`:32` 写“ascenders and descenders as stems and roots”。小写 `life` 有 ascender（l/f），没有 descender；`e` 在 x-height。该行至少不精确。
4. **“English word is four to eleven letters”**。`english-prompt-templates.md:62` 这么说，但同文件 `:58` 又举了 NO、GO、ONE、END 这些 2–3 字母词。应改为“most English words are 4–11 letters; short words are punches”。
5. **HAPPINESS 的 ascender 例子偏弱**。`english-prompt-templates.md:66` 说“A word with tall ascenders (HAPPINESS) can rise”。小写 `happiness` 只有 `h` 一个 ascender，有两个 `p` descender；用 HAPPINESS 说明“上升”不如用 `h` 的单点上升 + `pp` 的下坠对比来得准确。这不算错误，但举例不够精准。

这些是“小错误”，但对一个以“字体美学专家”自我定位的 Skill，参考文件里的字母事实错误会被用户直接抓住。建议修正并加一个“字母事实核对”清单。

### 5.5 术语、格式与示例的不一致

- **命名**：`prompt-templates.md:95` 叫“小小东原版”，`SKILL.md:110` 叫“小小东版”，`english-prompt-templates.md:148` 叫“Xiaoxiaodong Version”，`README.md:241` 叫“Xiao Xiaodong”。同一人名四种写法，至少应统一为“小小东 / Xiao Xiaodong”。
- **“作者版”**：`prompt-templates.md:24` 叫“作者版”，但 `README.md:280-284` 明确说模板源自小小东，14 条约束来自“你说的完全正确”。把 14 条约束版叫“作者版”，会模糊真正的作者归属。应改为“14 条约束版（据你说的完全正确扩展）”或类似。
- **格式**：中文示例是“方案表格 + 图片链接 + 风格对照总览 + 日期/模型页脚”；英文 `LOVE.md` 是“方案表格 + Poster 行 + Generation prompt + 变更说明”；其余英文示例只有“方案表格”，没有 Poster 行、没有 prompt、没有图片链接。`孤独` 又是另一种“语义理解 + 核心手法 + 五方案”的 v4 格式。十份示例，至少四种格式。
- **日期/模型**：中文示例页脚统一“2026-06-12 | Agnes AI agnes-image-2.1-flash”；英文 `LOVE.md` 写“GPT Image 2.6”，其余英文示例没有模型/日期。读者无法判断哪些图是同一模型、同一批次、同一版本。
- **图片**：中文示例用远程 URL，英文示例用本地 PNG；README 中文展示也是远程，英文展示本地。资产策略不统一，离线可用性与链接稳定性都受影响。

### 5.6 评分与判断

**d. 中英文双语一致性：6.0/10。** 英文侧的方法论明显更成熟，中文侧更像“人格宣言 + 答案表”；两边不是等价能力。最关键的缺口是汉字/偏旁工具箱、拼写核对协议、模型 caveat 与 fallback。若只评英文侧，可达 8.5；若只评中文侧，约 6.0；综合 6.0。

---

## 6. 自进化机制（维度 e）

### 6.1 只有叙事，没有机制

`evolution.md` 的文字是漂亮的：

> `:59`：“你会在多轮对话中自然地记住这位用户的偏好——不是通过机械的数据结构，而是通过艺术家的直觉。”
>
> `:74`：“每次成功的创作，你会在心中默默记下……”
>
> `:87`：“连续 5 次用了同一种风格 → ‘要不要试试完全不同的方向？’”

但“在心中默默记下”不是机制，是隐喻。仓库里没有：

- 任何记忆文件（`memory/`、`preferences.json`、`user-profile.md` 等）；
- 任何 schema（用户 ID、风格、色彩、画幅、复杂度、接受/拒绝、时间戳）；
- 任何读写指令（“生成后写入 X”“下一次生成前读取 Y”）；
- 任何计数器（3 次成功、2 次拒绝、连续 5 次）；
- 任何跨会话机制；
- 任何反馈采集协议（问什么、怎么记录、评分锚点是什么）；
- 任何隐私/同意说明。

`evolution.md:59` 自己限定“在多轮对话中”，这意味着**会话结束即遗忘**。这不是“long memory”，只是上下文窗口内的临时适应。README 的 `Long Memory`（`:72`）、“preferences accumulate over time”（`:84`）、“Each conversation makes the skill better — it remembers your taste”（`:262`）都没有实现依据。

### 6.2 阈值互相矛盾，且没有定义

- `README.md:84`：“After 3 successful uses of a style, it becomes a ‘strong preference.’ After 2 rejections, it gets de-weighted.”
- `evolution.md:87`：“连续 5 次用了同一种风格 → ‘要不要试试完全不同的方向？’”

一个是“3 次成功 / 2 次拒绝”，一个是“连续 5 次使用”；两者不是同一个指标，也没有说明“成功”是用户说“完美”、评分 ≥4、还是没有反对。没有定义，就无法实现，也无法测试。

### 6.3 反馈采集自相矛盾

- `README.md:221`：“After each generation, answer one question. The Skill learns.”
- `README.md:224`：示例是“Does the metaphor feel accurate? → 3/5”。
- `evolution.md:24`：“你不会每次都机械地问三个维度。你会像任何敏感的艺术家一样，从用户的语气中感受哪个维度最需要关注。”

一个说“每次问一个问题”，一个说“不要机械地问”，还有一个说“从语气感受”。三者没有统一。更实际的问题是：文本对话里的“语气”极不可靠；用户说“还行”可能是满意，也可能是礼貌性不满。没有显式评分或选择，偏好学习就是猜。

### 6.4 没有持久化，也没有跨会话隔离

即使 Agent 在单次对话中记住了偏好，下一次对话仍是白纸。要让“自进化”成立，至少需要：

1. **存储位置**：平台 memory 工具、`memory/preferences.json`、或用户级配置文件；仓库必须指定一个，并说明无 memory 工具时的降级行为。
2. **数据结构**：例如
   ```json
   {
     "user_id": "local-default",
     "preferences": {
       "style": {"minimal": {"accept": 3, "reject": 0, "weight": 1.0}},
       "color": {"dark": {"accept": 2, "reject": 1, "weight": 0.6}},
       "aspect_ratio": {"3:4": {"accept": 4, "reject": 0, "weight": 1.0}},
       "complexity": {"restrained": {"accept": 3, "reject": 0, "weight": 1.0}}
     },
     "history": [
       {"word": "孤独", "scheme": "white-field", "rating": 5, "timestamp": "2026-12-07T10:00:00+08:00"}
     ]
   }
   ```
3. **更新规则**：何时 +1、何时 -1、阈值、衰减（例如每 10 次生成权重 ×0.9）、重置、冲突处理。
4. **读取规则**：下一次生成前读取 top-N 偏好，作为**软先验**，不能覆盖词义判断。
5. **隐私/同意**：是否存储、存储多久、如何删除、是否跨用户共享。
6. **测试**：模拟 5 次会话，验证“3 成功→强偏好”“2 拒绝→降权”“跨会话仍生效”。

如果不想实现，正确的做法是**改文案**：把“Self-Learning / Long Memory / 自进化”改成“会话内适应 / in-conversation adaptation”，删掉“3 次/2 次”的量化承诺。现在的写法是产品承诺，不是设计愿景。

### 6.5 评分与判断

**e. 自进化机制：3.0/10，致命。** 不是“实现得不够好”，而是“没有实现”。它直接摧毁了 README 的核心差异化：如果去掉自进化，这个 Skill 仍然是一份优秀的提示词/人格文档；但 README 把它卖成了“every generation feeds into the next”的学习系统，这是不成立的。

---

## 7. 示例质量（维度 f）

### 7.1 视觉与文案亮点

- 英文四组（HAPPINESS / DESIRE / STRUGGLE / LONELINESS）展示了真正的字形思维：上升基线、字母 ascender/descender、counters、tracking、two weights、broken baseline、detached dot。这些不是“给词配图”，而是“让字形承担意义”。
- `LONELINESS.md:8-15` 的“空即是图”是全套最好的概念：词很小、字距很宽、画面几乎全空，字母像一个个喊向远方却无人回应的声音。`LONELINESS.png` 的执行也准确。
- `HAPPINESS.md:30-37` 的“light weight, barely there”和 `:52-59` 的“counters as small suns”都有细腻的字体设计感。
- `DESIRE.md:41-48` 的“tight tracking, no air”把“欲望是压迫”落到了字距上，是一个很聪明的装置。
- `STRUGGLE.md:52-59` 的“baseline shattered”把“没有立足之地”落到了基线上，概念与形式统一。
- 中文侧 `爱情` 方案三“咫尺呼吸”用两张脸之间的空间造字，是全套中文示例里最好的一个：文字不是被画出来，而是被关系定义。

### 7.2 “五种完全不同的视觉语言”是否成立？

README 说“Each word → 5 completely different visual languages”（`README.md:146,194`）。按“同一词的五方案是否共享同一核心隐喻/视觉语言”来评：

| 词 | 五方案共享的核心 | 差异度（1–5，评审主观） | 证据 |
|---|---|---:|---|
| 爱情 | “两个东西相遇/融合” | 2 | 丝带交织、水彩交融、脸对接、双星环绕、双墨融合；五种材质，一个母题 |
| 幸福 | “温暖/日常的幸福” | 3 | 童年剪影、饭菜、镂空光、剪纸、霓虹家宴；场景不同，情绪同一 |
| 欲望 | “吸引/占有/空洞” | 3 | 丝绒金液、万手、毒花、屏幕、巴洛克；4/5 共用红/金/黑 |
| 奋斗 | “向上/坚持” | 2 | 攀登者、血印、熔炉、破石、长跑；全部向上 + 晨曦/金光 |
| 孤独 | “极小的字 + 极大留白 + 人形” | 1 | 五种只是白纸/灰空/天际/横向/水泥地的背景变化，核心手法完全相同（`孤独:12-17`） |
| LOVE | “黑暗中的金色/红色光” | 2 | 心形 O、金缮、火焰、灯塔、日食；全部 dark + monumental serif + glow |
| HAPPINESS | 五种字形装置 | 4 | 上升基线、ascender、light weight、双 P、counters |
| DESIRE | 五种字形装置 | 3.5 | 火焰 S、向心倾斜、空心 counters、紧字距、S 河流；色彩同一 |
| STRUGGLE | 五种字形装置 | 3.5 | 裂纹、下坠 g、倾斜 T、双字重、破碎基线；色彩同一 |
| LONELINESS | 五种空间/字形装置 | 4 | 小字宽距、脱落的 i 点、长词地平线、闭合 counters、最后一个字母被留下 |

平均约 **2.8/5**。结论：**“一词一命”在“不同词之间”基本成立，在“同一词的五方案之间”被明显高估。** 多数五方案是“一个隐喻 × 五种材质/背景”，不是“五种视觉语言”。这不一定是错的——用户可能就想要同一词的五个方向——但 README 的“completely different visual languages”是不准确的。`孤独` 最严重：文件自己写“核心手法：文字+人形+极大留白”，然后五个方案只是换背景；这是“一方案五背景”，不是“五方案”。

### 7.3 示例违反 Skill 自己的硬规则

这是比“差异度”更严重的问题：示例是 Skill 的行为示范，但它们在多个硬规则上违规。

| 示例 | 违反的规则 | 证据 |
|---|---|---|
| `欲望` 方案四“屏幕之城” | `SKILL.md:132`：“水印、签名、Logo、二维码——这些不属于画面” | `欲望:54`：“手机、显示器、信用卡、二维码……每一块都在显示不同的欲望” |
| `幸福` 方案四“剪纸囍字” | 该文件 `:4`：“每张图只出现「幸福」二字，无其他文字” | `幸福:54`：“融入了‘囍’字的装饰元素” |
| LOVE 英雄方案“The O Is a Living Heart” | `SKILL.md:85,130`：英文拼写正确、每个字母都要在；`english-metaphor-mapping.md:17`：LOVE 的表层联想是“Hearts, roses, red, cupids”，应避免 | `LOVE.md:9-17`：O 被一颗心替代；`LOVE-heart.png` 视觉上读作 L❤VE，O 的字形不在 |
| LONELINESS 英雄方案 | `SKILL.md:91`、`prompt-templates.md:64`、`english-prompt-templates.md:115`：文字占画面 50% 以上；`SKILL.md:126`：文字不能太小 | `LONELINESS.md:15`：“The word occupies perhaps a tenth of the frame. The rest is nothing.” |
| `幸福` 方案五“霓虹家宴” | `SKILL.md:131`、`prompt-templates.md:87`：禁止“俗气霓虹” | `幸福:65-67`：暖金霓虹灯字；可辩称“不俗气”，但与硬禁止存在张力 |
| `爱情` 方案一“双旋共舞” | `prompt-templates.md:54`：“一个精准隐喻胜过十个装饰元素”；`SKILL.md:29`：克制即力量 | `爱情:15`：“百万樱花花瓣在字符周围飞舞” |
| `欲望` 方案二/四 | 同上，克制 | `欲望:28`：“无数只向上伸展的人手”；`:54`：“成千上万块发光屏幕” |

其中三条是**直接违规**，不是风格争议：

1. **二维码**：明确列在“不属于画面”的底线里，示例却把它当作造字元素。
2. **“囍”**：文件开头承诺“只出现幸福二字”，正文却加入另一个汉字。即使作为装饰纹样，它也是文字。
3. **心形替代 O**：Skill 说“错一个字、多一个字、少一个字，都是对造像对象的亵渎”；LOVE 的心形 O 在视觉上不是 O。你可以辩称“O 被设计成心形”，但 `LOVE-heart.png` 里的心是独立的发光符号，和 L/V/E 的衬线字形不连，读者第一眼看到的是“心”，不是“O”。这恰恰是英文笔记本列出的头号表层联想。

LONELINESS 的 50% 冲突则说明**规则本身有问题**，而不是示例错了。最好的作品违反了最硬的规则，这是规则需要修订的信号。

### 7.4 可复现性：只有 LOVE 有 prompt

- `LOVE.md` 每个方案都有 `Generation prompt` 代码块（`:19-23`、`:39-41`、`:57-59`、`:75-77`、`:93-95`），这是正确的示例格式。
- `HAPPINESS.md`、`DESIRE.md`、`STRUGGLE.md`、`LONELINESS.md` 只有 `Imagery interpretation`，没有 prompt、没有参数、没有画幅、没有负面提示词。
- 五个中文示例全部没有 prompt，只有描述 + 图片链接 + 页脚模型名。
- 没有任何示例给出：模型版本、采样参数、随机种子、重试次数、失败案例、迭代前后对比。
- 没有任何示例展示完整工作流：语义分析 → 隐喻选择 → 字形装置 → prompt → 生成 → 拼写核对 → 反馈。`孤独` 有语义分析但没有 prompt；`LOVE` 有 prompt 但没有语义分析。读者无法从示例中学到“如何从词走到图”。

对一份“教 Agent 做字体美学”的 Skill，示例的价值不只是“看，好看”，而是“看，这样做”。现在的示例更像作品集，不是教程。

### 7.5 示例图观察（评审查看 PNG 后）

- `LOVE.png`（README 英文主展示）：一条连续金线，O 是圆环，V 与线纠缠；文字可读，但整体是“金色线条 + 深蓝底”的单一视觉语言。它其实是 `LOVE.md:111-117` 所说“被用户拒绝的旧五方案”之一（One Continuous Line），却被 README 当作当前主展示。这是资产与文档的错位（见 8.2/9-S3）。
- `LOVE-heart.png`：心形替代 O，视觉冲击强，但“心”是表层符号；且心形与周围衬线字母风格不统一。概念上“O 即心”很聪明，执行上更像“把心放在 O 的位置”。
- `LOVE-kintsugi.png`：黑石 + 金裂缝，字母被裂缝穿过，是五张里最符合“字形即隐喻”的一张；但金色裂缝的质感偏通用，和“爱”的特定性弱。
- `LOVE-lighthouse.png`：金色光柱 + 云层，字母本身没有被重力/光改变，隐喻主要在背景光。按英文笔记本 `:48` 的标准“A force that only exists in the background is illustration”，这张更接近“光中的字”，不是“字形的隐喻”。
- `HAPPINESS.png`：整词沿对角线上升，拼写正确；概念说“像台阶一步一步”，图更像一条平滑斜线，不是 stepwise。整体优雅，但文字面积不大，靠留白与斜线获得主导。
- `DESIRE.png`：极窄字距 + 深红近黑，字母相互挤压，S 火焰化；拼写可读但边缘字母被裁切，对比度低，缩略图下辨识度弱。它更像模板 B 的“tight tracking”方案，而不是模板 A 的“stretched upward”方案——概念与执行有偏移。
- `STRUGGLE.png`：文字拼写可读，但字体不是文案说的“Clarendon 式厚板衬线”；实际是圆润、超粗、近乎无衬线的展示体，裂缝也更像石纹而非“钢”。这正好证明英文 caveat 的“模型不排字，只画字”；但示例仍以“Clarendon”描述它，说明示例没有做“描述—输出”一致性核对。
- `LONELINESS.png`：拼写正确，小字 + 宽字距 + 巨大空白，执行准确；但文字面积约 10%，与 50% 规则冲突（见 7.3）。

### 7.6 评分与判断

**f. 示例质量：6.0/10。** 视觉审美 8 分，方法示范 5 分，规则一致性 4 分。它们是漂亮的作品集，但没有完成“示例即教程”的任务；`孤独` 的五方案同质化、`LOVE` 的旧图错位、`STRUGGLE` 的字体描述失真、`DESIRE` 的低对比，都是可复现的证据。

## 8. 工程规范（维度 g）

### 8.1 许可证与第三方内容权利

这是最容易被忽视、但风险最高的一组问题。

**（1）README 文件树与 LICENSE 实际不一致**

- `README.md:238`：`├── LICENSE                           # Apache 2.0`
- `LICENSE:1`：`MIT License`
- `README.md:291`：`MIT`

同一份 README 里，文件树说 Apache 2.0，License 段说 MIT，实际文件是 MIT。这不是“版本差异”，是**同一快照内的自相矛盾**。对使用者来说，法律上以 LICENSE 文件为准（MIT），但文件树会误导尽职调查。修复只需一行，但说明仓库缺少基本的文档核对。

**（2）第三方 prompt 的授权不清**

README 的 Credits 写：

> `README.md:280-285`：“This Skill is built upon the pioneering work of: 小小东 — Original ‘typographic concept poster’ prompt design; 你说的完全正确 — Extended version with 14 design constraints. Prompt sources: WeChat Article…”

同时 `README.md:60` 说：

> “So I distilled them. Not by copying — by extracting the *methodology*.”

但 `prompt-templates.md:95` 的标题是“模板 B：小小东原版”，`prompt-templates.md:24` 的模板 A 是 14 条规则——正好对应 Credits 里“你说的完全正确”的 14 条约束扩展版。把这两个模板整体以 MIT 重新发布，至少存在三个问题：

1. **“原版”与“Not by copying”矛盾**：如果模板 B 是“原版”，它就不是“提取方法论后的重写”；如果是重写，就不该叫“原版”。二者必有一个不准确。
2. **授权链缺失**：微信文章中的 prompt 文本是否允许转载、改编、再许可？仓库没有声明获得授权，也没有第三方 NOTICE。MIT 只能覆盖作者有权许可的部分；第三方文本不能自动被 MIT 覆盖。
3. **署名与命名不一致**：模板 A 叫“作者版”，但它的 14 条约束来自“你说的完全正确”；这会弱化原作者的署名。模板 B 叫“小小东原版”，却又被整体 MIT 许可。

建议：

- 在 `THIRD-PARTY-NOTICES.md` 中逐项列出：来源、作者、URL、原始许可/授权状态、是否改编、改编范围。
- 若未获得明确授权，删除或重写受影响的模板文本（clean-room rewrite），不要直接以 MIT 再许可。
- 统一命名：`Template A — 14-constraint version (after 你说的完全正确)`、`Template B — Xiao Xiaodong original (used with permission)`；没有 permission 就不要写 “original”。
- 在 `SKILL.md` frontmatter 加 `license: MIT`，在 README 文件树改为 `LICENSE # MIT`。

### 8.2 文件树、资产与计数：多处与仓库实际不符

| 文档声明 | 位置 | 实际 | 判定 |
|---|---|---|---|
| `LICENSE # Apache 2.0` | `README.md:238` | `LICENSE:1` MIT | 错误 |
| `examples/01-奋斗/` … `05-爱情/` 五个目录 | `README.md:245-251` | 实际是 `examples/奋斗_字体美学五方案.md` 等 5 个扁平文件，无目录 | 错误 |
| “Four words. Twenty visions.” | `README.md:91` | 中文示例有 5 个词、25 个方案；`孤独` 未进入展示 | 不准确 |
| “See all 20 designs” | `README.md:146` | 实际 25 个中文方案 | 不准确 |
| “Five Words. Five Posters.” | `README.md:150` | 英文有 5 个词，但 `images/` 有 8 张 PNG（LOVE 3 张 + 其余 4 张） | 不准确 |
| “The five hero posters … one per word” | `images/README.md:3` | 8 张 PNG；LOVE 有 3 张 | 错误 |
| “Each poster is Scheme 1 (the hero scheme)” | `images/README.md:11` | `LOVE-kintsugi` 是 Scheme 2，`LOVE-lighthouse` 是 Scheme 4；`LOVE.png` 是旧方案 | 错误 |
| “All five words are spelled correctly” | `images/README.md:11` | `LOVE-heart` 用一颗心替代 O，O 的字形不在 | 有争议/不准确 |
| “附五张示例海报” | `SKILL.md:144` | 8 张 PNG | 不准确 |
| “Upload SKILL.md and the entire references/ folder” | `README.md:208` | SKILL 还引用 `examples/english/`；只上传 references 会缺示例 | 不完整 |

这些不是吹毛求疵：对一个“安装即用”的 Skill，文件树错会导致用户找不到示例，资产计数错会误导展示，许可证错会影响采用。建议加一个**文档一致性检查脚本**：列出仓库实际文件、解析 README 的树、核对图片数量、核对 LICENSE 首行、核对 frontmatter 版本。纯 Markdown 项目也可以用 20 行 Python/Node 脚本或 GitHub Action 做。

### 8.3 版本管理与 changelog

- 没有 `CHANGELOG.md`。
- `UPGRADE-NOTES.md` 是设计哲学文章，不是 changelog；它按 v1/v2/融合版叙事，但没有日期、版本号、变更清单、兼容性说明。
- `SKILL.md` frontmatter 没有 `version`。
- 本地 `.git/packed-refs` 只有 `refs/remotes/origin/master`，没有 tag；无法验证上游 release。
- 示例页脚日期为 `2026-06-12`，当前评审快照为 `2026-12-07`，半年内没有变更记录。
- `examples/孤独_字体美学五方案.md:1` 标“v4”，其他中文示例没有版本；读者不知道 v4 是 Skill 的 v4、方案的 v4，还是生成批次的 v4。

建议：采用 `0.x.y` 语义化版本；在 `SKILL.md` frontmatter 加 `version`；建立 `CHANGELOG.md`（Added/Changed/Fixed/Removed）；给每个示例加 `Skill version / model / date / prompt version`；给 release 打 tag。否则“v1→v2→融合版”的故事无法落地到可安装的版本。

### 8.4 平台兼容与安装说明不可靠

`README.md:266-274` 的兼容表：

| 平台 | 文档说法 | 评审判断 |
|---|---|---|
| OpenClaw | `git clone` into skills directory | 需核实；没有版本/路径/测试证据 |
| Windsurf / Claude Code | `git clone` into `.skills` directory | 与常见约定不符：Claude Code 通常是 `.claude/skills/`（项目）或 `~/.claude/skills/`（用户），不是 `.skills` |
| Cursor | `git clone` into `.cursor/rules` directory | Cursor rules 通常是 `.cursor/rules/*.mdc`；`SKILL.md` + YAML frontmatter 不是 Cursor rule 格式，需核实 |
| WorkBuddy / QClaw | Upload SKILL.md + references/ | 需核实上传格式、是否支持多文件引用 |
| Any markdown-skill agent | Point agent to SKILL.md | 过度承诺：Skill 依赖按需读多个 reference、查看生成图核对拼写；纯文本/无 vision 的 Agent 做不到 |

安装步骤也有逻辑混用：

> `README.md:203-208`：先 `git clone` 到 `~/your-agent/skills/font-aesthetics`，然后“Upload `SKILL.md` and the entire `references/` folder through your agent's skill management UI. Keep the directory structure intact.”

如果已经 clone 到 skills 目录，为什么还要 upload？如果是 upload 流程，为什么先 clone？两种路径应分开写。且 upload 说明漏了 `examples/english/`，而 `SKILL.md:144` 引用了它。

建议：按平台分节，每节给“验证过的版本 + 精确路径 + 最小安装步骤 + 如何确认被加载 + 常见错误”；对不支持的平台明确写“不支持/未测试”，不要全部打 ✅。

### 8.5 可访问性、资产与 CI

- **图片无 alt 文本**：README 的 HTML `<img>` 只有徽章有 `alt`，展示图没有；对屏幕阅读器和无图环境不友好。中文示例的 Markdown 图片有 alt（“方案一”），英文示例没有内嵌图。
- **远程资产**：中文展示图全部是 `platform-outputs.agnes-ai.space` 远程 URL；离线、链接失效、隐私/追踪都不可控。英文图是本地 PNG，策略不统一。
- **图片体积**：8 张 PNG 合计约 13.8 MB，最大 `STRUGGLE.png` 约 3.1 MB；没有 WebP/缩略图/响应式尺寸。对 README 首屏加载不友好。
- **图片授权**：生成图使用 GPT Image 2.6 / Agnes AI，仓库没有说明模型服务条款、商用许可、肖像/风格版权。至少应加一行“images are generated outputs; check model terms”。
- **CI/校验**：没有链接检查、文件树检查、token 预算检查、Markdown lint、拼写检查。纯 Markdown 项目也可以用 GitHub Actions 做这些。
- **`.gitattributes`**：`file` 显示 CRLF 行尾；跨平台协作可能出现混合行尾。建议 `.gitattributes` 统一 `text=auto` 或 `*.md text eol=lf`。
- **小笔误**：`prompt-templates.md:10` “提示词遵循出现问题后”应为“提示词使用出现问题后”；`evolution.md:68` 在中文句中直接写 “historically”，应改为“历史上/以往”。
- **贡献规范**：没有 `CONTRIBUTING.md`、issue/PR 模板、示例提交格式。对一个靠社区贡献词的 Skill，这会限制扩展。

### 8.6 评分与判断

**g. 工程规范：4.5/10。** 仓库干净、文件不大、LICENSE 存在，这是优点；但许可证自相矛盾、文件树错误、资产计数错误、无 changelog/version、平台兼容未验证、无 CI/可访问性，这些是“公开发布级”项目不该有的。4.5 分是“能读，但不能放心依赖”的水平。

---

## 9. 问题分级清单（维度 h）

统计：**致命 1 项，严重 11 项，建议 10 项，共 22 项。**

### 9.1 致命（P0）

| ID | 问题 | 关键证据 | 影响 | 修复 |
|---|---|---|---|---|
| **F-01** | 自进化/长期记忆没有实现 | `README.md:4` 徽章 `Evolving-Self-Learning`；`README.md:66-84` `Long Memory`、3 次成功/2 次拒绝；`evolution.md:59,74` “多轮对话”“在心中默默记下”；仓库无任何 memory 文件/schema/工具调用 | 核心差异化不成立；跨会话学习是空头承诺；README 的“Self-Learning”构成误导 | 二选一：① 实现 `memory/preferences.json` + 显式反馈 + 计数/衰减/隐私；② 改文案为“会话内适应”，删除 Long Memory 与 3/2 量化承诺 |

### 9.2 严重（P1）

| ID | 问题 | 关键证据 | 影响 | 修复 |
|---|---|---|---|---|
| **S-01** | 许可证与第三方 prompt 权利不清 | `README.md:238` Apache vs `LICENSE:1` MIT vs `README.md:291` MIT；`prompt-templates.md:95` “小小东原版”；`README.md:60` “Not by copying”；`:280-285` Credits | 法律/信任风险；MIT 可能覆盖不了第三方文本 | 修正文件树；加 `THIRD-PARTY-NOTICES`；确认授权或 clean-room 重写；统一命名与 SPDX |
| **S-02** | 文件树、资产计数、版本元数据与实际不符 | `README.md:245-251` 编号目录 vs 扁平文件；`:91,146,150` 20/25、5/8 计数错误；`images/README.md:3,11`；无 CHANGELOG/version/tag；`孤独` 标 v4 | 安装/展示/维护误导；无法判断版本 | 修正树与计数；加 `CHANGELOG.md`、semver、tag、日期、`version` frontmatter；加一致性检查脚本 |
| **S-03** | 英文主展示使用被否定的旧 LOVE 方案 | `README.md:156-158` 展示 `LOVE.png` “One Continuous Line”；`LOVE.md:5,111-117` 说旧五方案被用户拒绝，当前 Scheme 1 是 heart，poster 是 `LOVE-heart.png`；`images/README.md:11` 说每张都是 Scheme 1 | 展示与示例文档矛盾；用户看到的不是当前最佳方案 | 把 README 主展示换成 `LOVE-heart.png` 或明确标注“旧版/已废弃”；修正 images README 的计数与 Scheme 映射 |
| **S-04** | 示例不可复现，五方案同质化 | 只有 `LOVE.md` 有 prompt；其余 4 个英文示例和 5 个中文示例无 prompt/参数/种子/画幅；`孤独:12-17` 一个核心手法 × 5 背景；`爱情` 5 方案共享“融合”母题；`奋斗` 5 方案共享“向上”母题 | 示例不能证明方法；用户无法复现；`completely different visual languages` 被高估 | 每个方案补 prompt、模型、参数、画幅、负面词；每词至少 3 个真正不同的“力/字形装置”；加一个端到端教程 |
| **S-05** | 示例违反 Skill 自己的硬规则 | 二维码：`欲望:54` vs `SKILL.md:132`；囍：`幸福:4,54`；心形 O：`LOVE.md:9-17` vs `SKILL.md:85,130`；LONELINESS 10% vs `SKILL.md:91`；霓虹：`幸福:65` vs `SKILL.md:131`；百万花瓣：`爱情:15` vs `prompt-templates.md:54` | 示例教出与规则相反的行为；损害可信度 | 要么改示例，要么给规则写“除非它是隐喻本身”的例外；建立示例→规则的核对表 |
| **S-06** | 中英文不等价，中文侧缺关键能力 | 英文有 caveat（`english-prompt-templates.md:24-33`）、拼写绝对（`:39-41`）、字母工具箱（`english-metaphor-mapping.md:57`）、fallback（`:236`）；中文无；`prompt-templates.md:50` “英文必须可读” vs `SKILL.md:85` “拼写正确” | 中文用户拿到更弱、更不可验证的 Skill；“双语支持”名不副实 | 新增中文 `character-toolkit.md`；把 caveat/拼写/fallback 移植到中文；统一标准 |
| **S-07** | 模板自相矛盾、冗余、字数声明失实 | `prompt-templates.md:24` “约 5000 字” vs 实际 1,873 字符；`:50` vs `SKILL.md:85`；`:64` 50% vs `:121` 极简留白；`:124` 辅助短句 vs `english-prompt-templates.md:30` one word；`:87` 禁止霓虹 vs 示例霓虹；`:78` 把拼写检查写进 prompt；英文 caveat/拼写提醒在 5 处重复 | 规则冲突导致输出不稳定；token 浪费；事实错误 | 建立 A/B 冲突优先级；合并重复段落；把拼写检查移到 Agent 后处理；修正字数 |
| **S-08** | “人格驱动/0 禁止”叙事不实，关键判断不可操作 | `UPGRADE-NOTES.md:32` “禁止 0 次” vs `SKILL.md:135` 两次“禁止”；`SKILL.md:126-133` 8 条底线是禁止清单；`SKILL.md:18,73` “专家自然知道/会问”无触发条件；`UPGRADE-NOTES.md:95-103` 测试无 自由 示例、无指标 | 核心论点被可证伪的事实削弱；Agent 行为不可复现 | 把“0 禁止”改为“保留少而精的审美底线”；给模型检测、歧义提问、反馈解析写触发器；补 自由 示例或删除测试声明 |
| **S-09** | 平台兼容与安装说明不可靠 | `README.md:266-274` 全部 ✅；`.skills` vs 常见 `.claude/skills`；Cursor `.cursor/rules` 与 SKILL.md 格式不符；“Any markdown-skill agent”过度承诺；`:203-208` clone/upload 混用；漏 examples | 用户按文档安装失败；信任受损 | 按平台写验证过的路径/步骤/截图/troubleshooting；未测试就标“未验证”；区分 clone 与 upload；补 examples |
| **S-10** | token 开销与“8000 tokens 太长”论证自相矛盾 | `README.md:56` 说 8000 tokens 没人扛得住；实测 SKILL 3.4k、中文全量 9.9k、英文全量 12.4k、英文最低 9.1k；`prompt-templates.md:24` “5000 字” vs 1,873 字符 | 立论不可信；渐进加载没有预算/协议 | 明确 L0–L3 加载层与 token 上限；拆分英文模板文件；修正 8000/5000 说法 |
| **S-11** | 英文隐喻表事实性错误 | `english-metaphor-mapping.md:34` GRIEF 的 O；`:36` LONGING 的 U/C；`:32` LIFE 的 descender；`english-prompt-templates.md:62` “4–11 letters” vs `:58` NO/GO/ONE/END；`:66` HAPPINESS ascender 例子偏弱 | 削弱“字体专家”可信度；误导字形装置选择 | 修正字母事实；每条词条列出“该词实际含有的字母”；加核对清单 |

### 9.3 建议（P2）

| ID | 建议 | 说明 |
|---|---|---|
| **N-01** | 给所有示例补 prompt/参数/种子/画幅/负面词 | 让示例从“作品集”变成“教程”；至少 LOVE 已示范格式 |
| **N-02** | 修 README 的树、计数、链接，并加自动检查 | 文件树、20/25、5/8、Apache/MIT 都可脚本核对 |
| **N-03** | 加英文 `SKILL.md` 或双语核心；frontmatter 加英文关键词、`version`、`license` | 解决英文发现性与版本/许可元数据 |
| **N-04** | 建 `CHANGELOG.md`、semver、tag、日期 | 让 v1/v2/融合版/v4 可追踪 |
| **N-05** | 新增中文汉字/偏旁工具箱、surface vs. deep 测试、五方案差异清单 | 补中文侧最大的方法论缺口 |
| **N-06** | 拆分英文 prompt 文件，合并重复 caveat，加章节锚点与加载预算 | 降低 5.7k token 单文件的最坏加载成本 |
| **N-07** | 图片加 alt、中文图本地化、PNG 转 WebP/缩略图、补图片授权说明 | 可访问性、离线可用性、加载性能 |
| **N-08** | 加 `CONTRIBUTING.md`、CI（链接/树/token/lint）、`.gitattributes`，修笔误 | 工程化与社区扩展 |
| **N-09** | 若实现记忆，加隐私/同意/删除机制 | 偏好数据涉及用户口味，应有边界 |
| **N-10** | 加 “Limitations / When not to use / Model assumptions” | 说明文字渲染可靠性、成本、vision 依赖 |

---

## 10. 修复路线图

### P0：发布前必须做（1–3 天）

1. **修正许可证与文件树**：`LICENSE # MIT`；补 `THIRD-PARTY-NOTICES.md`；确认模板授权或重写；统一“小小东/你说的完全正确”的署名。
2. **处理自进化**：若不做持久化，删除 `Self-Learning`、`Long Memory`、3 次/2 次承诺；若做，按 6.4 的 schema 落地。
3. **修正示例与硬规则冲突**：二维码、囍、心形 O、LONELINESS 50%；要么改示例，要么给规则加“除非它是隐喻本身”的例外，并在示例中显式说明。
4. **修正 README 展示**：把旧 `LOVE.png` 换掉或标注废弃；修正 20/25、5/8、Scheme 映射。
5. **修正事实性数字**：“约 5000 字” → 1,873 字符；“8000 tokens 太长” → 给出真实预算表。

### P1：两周内（质量提升）

6. **双语对齐**：中文 `character-toolkit.md`；中文补 AI caveat、拼写核对、fallback；英文补 `SKILL.md` 或双语核心。
7. **模板系统化**：A/B 冲突矩阵；合并重复 caveat；把“拼写检查”从 prompt 移到 Agent 后处理；拆分英文 prompt 文件，加 L0–L3 加载协议。
8. **工程元数据**：`CHANGELOG.md`、semver、tag、frontmatter `version`；平台安装说明逐项验证；补 examples/README。

### P2：持续改进

9. **示例差异化**：每个词至少 3 个真正不同的“力/字形装置”；补端到端教程、失败案例、迭代对比。
10. **可访问性/资产**：alt、WebP/缩略图、本地化图片、图片授权说明。
11. **CI**：链接检查、文件树检查、token 预算检查、Markdown lint、拼写检查。
12. **测试**：用 5–10 个词做 A/B 盲评；记录“文字准确率、隐喻准确度、风格匹配度、审美满意度”；验证记忆机制（若实现）。

---

## 11. 结论

### 11.1 这是一份什么样的作品？

它首先是一份**有审美人格的 Skill 宣言**，其次才是一份提示词工具。它最好的部分——人格定义、三层禁止分类、英文拉丁字母方法论、LONELINESS/HAPPINESS 等示例——说明作者真的思考过“文字如何成为图像”，而不是把 8000 字 prompt 换个壳。

它最差的部分——自进化空头承诺、双语不等价、示例违反硬规则、工程元数据失真——说明它被“产品叙事”拖累了：README 想把它卖成一个会学习的设计师，但仓库里只有一个会写漂亮话的静态文档。

### 11.2 最值得保留的三件事

1. **人格驱动的核心思想**：定义“你是谁”比列“你不能做什么”更能产生有品质的行为。这个观点值得保留，但要诚实地说“人格 + 少而精的底线”，而不是“0 禁止”。
2. **英文隐喻方法论**：六步流程、盲测、字母工具箱、surface vs. deep、AI caveat、合成 fallback。这是全仓库最成熟的部分，应该成为中文侧的模板。
3. **“第一眼文字、第二眼隐喻、第三眼审美”的验收句**：它比“50% 面积”更能判断作品是否成立。

### 11.3 最该先改的三件事

1. **把“自进化”改成真话**：要么实现持久化记忆，要么改名为“会话内适应”。这是诚信问题，不是功能问题。
2. **让示例遵守规则，或让规则承认例外**：二维码、囍、心形 O、LONELINESS 50%——这四组冲突不解决，示例就在教用户“规则可以随便破”。
3. **修正许可证、文件树、资产计数**：Apache/MIT、编号目录、5/8 张图、旧 LOVE 方案——这些是一小时能修完的，但不修会持续损害可信度。

### 11.4 最终判断

**6.0/10（C+）。** 作为灵感库、方法论文本、英文提示词参考：值得读，值得借鉴，部分段落（英文隐喻方法、三层禁止分类）达到 8.5–9 分。作为“自学习、跨模型、双语、开箱即用”的生产级 Skill：目前不成立，主要卡在自进化、双语一致性、示例可复现性与工程元数据。

如果只做 P0 的三件事（自进化改真话、示例/规则对齐、许可证/文件树修正），分数可以到 **7.0–7.5**；再把中文侧补上汉字工具箱与拼写/模型 caveat，有机会到 **8.0**。它现在不是失败的作品，而是一份**被营销话术和文档漂移拖累的好文本**。

---

*评审方法说明：本报告中的字符数、汉字数与 token 数为静态统计/估算；示例图观察基于仓库内 8 张 PNG；平台兼容性判断基于仓库内声明与常见目录约定，未做实际安装测试。*



