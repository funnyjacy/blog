# funnyjacy 的博客

基于 Astro 7 的个人博客，托管在 GitHub Pages。

- 线上地址：[https://funnyjacy.github.io/blog/](https://funnyjacy.github.io/blog/)
- RSS：[https://funnyjacy.github.io/blog/rss.xml](https://funnyjacy.github.io/blog/rss.xml)

## 写文章

在 `src/content/blog/` 新建 `.md`（建议命名 `YYYY-MM-DD-标题.md`），推送到 `main` 后由 GitHub Actions 自动构建部署：

```yaml
---
title: 标题                       # 必填
pubDate: 2026-12-28              # 必填
description: 一句话摘要           # 可选
updatedDate: 2026-12-29          # 可选
category: 教程                    # 可选，填「教程」进入首页分类筛选
video: /blog/videos/demo.mp4     # 可选，视频文章（带 /blog 前缀，自动标「视频」）
videoPoster: /blog/videos/封面.jpg # 可选，视频封面
---
```

## 常用写作语法

- **图片控制**：默认居中、80% 宽。在图片语法后紧跟第二对括号（无空格）可单图覆盖：
  ```markdown
  ![说明](./xxx.assets/图.png)(width: 400, class: align-left)
  ```
  常用属性：`width`、`style`、`quality`，对齐 `class` 支持 `align-left` / `align-right` / `full`。
- **图片图注**：图片下方**空一行**，整段用一对 `*斜体*` 包裹（紧挨同行会被当作图片属性吞掉）。
- **公式与脚注**：支持 KaTeX（`$...$` / `$$...$$`）和标准 Markdown 脚注（`[^1]`，支持悬停预览与点击跳转高亮）。

## 维护速查

- 站点信息、giscus 评论、Umami 统计：`src/consts.ts`
- 关于页：`src/content/about.md`
- 音乐歌单：`src/data/songs.js`
- 静态资源：`public/`（站内引用需带 `/blog/` 前缀）

## 本地预览

需要 Node.js `>= 22.23.4`：

```bash
npm run dev                                                    # 开发预览（不含搜索）
npm run build && npx pagefind --site dist && npm run preview   # 完整预览（含搜索）
```
