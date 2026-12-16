# 字体美学 · Font Aesthetics — 线上展览

`docs/` 是 [Greatbeing/font-aesthetics](https://github.com/Greatbeing/font-aesthetics) 的 GitHub Pages 展示站，线上地址：

**<https://greatbeing.github.io/font-aesthetics/>**（已设为仓库 About 的 Website 链接）

纯静态、零构建、零运行时依赖；直接打开也能工作。

## 展览结构

| 章节 | 内容 |
| --- | --- |
| **Hero** | 字，是尚未出生的视觉思想。精选作品自动轮换，可用左右箭头或圆点切换；指针轻微视差（仅桌面、尊重减弱动态设定） |
| **策展手记** | 墨/纸反差纸带：设计宣言与三条原则 |
| **展厅 `#gallery`** | 10 个词（中文 5 + English 5）分别成厅，每厅 5 个视觉命题；27 张现行海报 + 23 个「未显影」字体概念牌。点击任意作品打开灯箱，阅读色彩、构图、完整意象、提示词，可复制提示词，支持 ←/→ 与 Esc。支持分享式地址 `#gallery/zh/love`、`#gallery/en/LOVE` |
| **造像台 `#atelier`** | 六个完整策展示例（自由 / 控制 / 时间 / 沉默 / 梦 / 远方）可切换并复制完整提示词；输入任意词生成造像委托 |
| **六次转译** | 六步方法论文本与字形装饰 |
| **获取** | 三步安装、命令复制、GitHub / README 链接 |
| **页脚** | 宣言、导航与许可 |

右上角可切换 **夜展 / 纸色** 两套灯光，偏好存入 `localStorage`。

## 文件

| 文件 | 内容 |
| --- | --- |
| `index.html` | 语义化结构、SEO / Open Graph 元数据、初始主题脚本 |
| `styles.css` | 全部手写样式、双主题变量、响应式与 `prefers-reduced-motion` |
| `app.js` | 轮播、展厅切换、灯箱（焦点锁定/恢复）、造像台、主题、滚动显现与导航状态 |
| `data.js` | 由 `tools/build_site.py` 从 Markdown 示例生成的目录（词条、方案、配图变体、提示词），勿手改 |
| `assets/posters/{zh,en}/` | 480w / 900w WebP 响应式变体（由源 PNG 生成） |
| `assets/og-cover.jpg` | 社交分享封面（1200×630） |
| `assets/preview-hero.jpg` | 主页面预览（README 展示用，1440×900） |
| `robots.txt` / `sitemap.xml` | 搜索引擎基础信息 |

## 发布

仓库已开启 Pages：**Settings → Pages → Source: Deploy from a branch → `master` + `/docs`**。推送到 `master` 后由 GitHub Pages 自动构建。仓库 About 的 Website 指向此站。

本地预览（任选）：

```bash
# 直接打开
start docs/index.html

# 或本地服务器（推荐，行为与线上一致）
python -m http.server 8000 --directory docs
# → http://localhost:8000/
```

## 更新展品

1. 修改 `examples/` 下的方案 Markdown（标题、意象、提示词或配图）。
2. 若新增/替换海报，把原图放入 `examples/images/zh/` 或 `examples/english/images/`，并在 `tools/build_site.py` 的 `EN_POSTERS`（如适用）或 Markdown 图片引用中登记。
3. 运行重建（Pillow 只在生成图片变体时需要）：

```bash
python tools/build_site.py
```

脚本会重写 `docs/data.js` 并生成/更新 `docs/assets/posters/` 的 WebP。素材字形、计数与提示词全部来自 Markdown，不靠页面手抄。

## 说明

- 展示计数为 **27 张现行海报**（中文 20 + 英文 7）与 **50 个方案**（10 词 × 5）；「未显影」是概念性字体排版牌，不冒充已生成图片。部分英文方案与中文「孤独」尚无海报，页面会如实标注。
- 视觉资源均来自仓库自身的海报与手写 CSS/排版；字体通过 Google Fonts 加载 Noto Serif SC、Cormorant Garamond、Manrope、DM Mono，断网时回退到本机宋体 / Georgia / 系统无衬线 / 等宽，布局不会崩坏。
- 文案中的数字与方案标题以 `examples/` 源文件为准；每次改完示例，重跑 `tools/build_site.py` 即可同步。
