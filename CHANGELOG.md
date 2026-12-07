# Changelog

本仓库不沿用语义化版本号前的历史以 commit 记录为准；自 v1.1.0 起记录用户可感知的变更。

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