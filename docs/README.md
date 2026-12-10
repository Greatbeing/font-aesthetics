# 字体美学 · Font Aesthetics — 展示站点

`docs/` 是仓库 [Greatbeing/font-aesthetics](https://github.com/Greatbeing/font-aesthetics) 的 GitHub Pages 展示页：纯静态、零构建、零外部 JS 依赖。

## 文件

| 文件 | 内容 |
| --- | --- |
| `index.html` | 语义化结构与全部文案（Hero / 六步方法论 / 作品画廊 / 进化引擎 / Credits） |
| `styles.css` | 手写样式；颜色、间距、字体由 CSS 变量统一管理；墨（暗）/ 纸（亮）双主题 |
| `app.js` | 作品数据、筛选、中英切换、灯箱、主题记忆、滚动进度与字距动效 |

## 在 GitHub 上启用

1. 打开仓库 **Settings → Pages**。
2. **Build and deployment → Source** 选择 **Deploy from a branch**。
3. Branch 选 `master`，文件夹选 **`/docs`**，保存。
4. 几分钟后访问 `https://greatbeing.github.io/font-aesthetics/`。

## 本地预览

直接双击 `docs/index.html` 即可（`file://` 下主题记忆可能受浏览器限制，不影响浏览）。
如需本地服务器，在仓库根目录运行：

```
python -m http.server 8000
```

然后访问 `http://localhost:8000/docs/`。

## 图片说明

作品海报不在 `docs/` 内，页面通过 `raw.githubusercontent.com` 绝对 URL 引用仓库中的原图（中文 `examples/images/zh/`，英文 `examples/english/images/`），加载失败时回退到相对路径 `../examples/...` 以支持本地预览。所有文件名均逐一核对自仓库的 `examples/*.md`，未编造。

方案「孤独」五式与部分英文方案的生成提示词已入库、海报尚未生成，页面中以虚线卡片标注 `PROMPT READY · POSTER PENDING`，如实呈现而不占位假图。
