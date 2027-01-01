<div align="center">

<img src="./Site/public/logo/logo.svg" width="96" height="96" alt="UXUI logo" />

# UXUI

**写给自己的、会呼吸的博客主题。**
Material 3 Expressive · Astro 7 · Svelte 5 · Tailwind CSS 4

[![Node.js](https://img.shields.io/badge/Node.js-%E2%89%A526.13.0-5FA04E?logo=nodedotjs&logoColor=white)](./Site/package.json)
[![pnpm](https://img.shields.io/badge/pnpm-11.28.2-F69220?logo=pnpm&logoColor=white)](./Site/pnpm-workspace.yaml)
[![Astro](https://img.shields.io/badge/Astro-7.4-BC52EE?logo=astro&logoColor=white)](./Site/astro.config.mjs)
[![MIT](https://img.shields.io/badge/License-MIT-3DA639.svg)](./LICENSE)

</div>

---

## 这是什么

`UXUI` 是 `UX459Blog` 的站点源码，一个**静态、SSR 优先**的二次元风格个人博客主题：以 Material 3 Expressive 为设计底座，配色随光与心情漂移，页面切换不打断氛围，细节让个人的网络角落活起来。

它是从 [`Shirone`](https://github.com/LyraVoid/Shirone)（MIT）演化而来的自用版本：**内容、数据、样式、脚本全部自行掌控**，随时可以继续往深处改。

```
┌───────────── 浏览器 ─────────────┐
│  Swup 持久外壳 + 渐进增强脚本     │
├──────────────────────────────────┤
│  Astro 7 SSR → 静态 dist/        │
│  ├─ Svelte 5 交互群岛            │
│  ├─ Tailwind CSS 4 + Stylus      │
│  └─ M3E Token 驱动的组件系统      │
├──────────────────────────────────┤
│  内容层：Markdown / MDX + 数据    │
└──────────────────────────────────┘
```

## 亮点

| | |
| --- | --- |
| 🎨 **动态 HCT 配色** | Material 3 / M3 Expressive 规范，9 种调色风格 + 色相取色器，明暗双模式 |
| 🖼️ **横幅与纹理** | 纯色 / 横幅背景切换，5 套背景纹理预设，访客偏好本地持久化 |
| 🧭 **Swup 无刷新导航** | 保留应用外壳、路由进度条，支持 `prefers-reduced-motion` |
| ✍️ **长文写作** | Markdown + MDX、KaTeX 数学、Mermaid 图表、提示块、增强代码块、图片画廊 |
| 🔍 **搜索与订阅** | Pagefind 全文搜索、RSS、sitemap |
| 📚 **内容页面** | 归档、分类、标签、系列、友链、瞬间、相册、追番、项目、技能、设备、游戏、时间线 |
| 🌐 **多语言界面** | 内置 10 套界面语言 |
| 🧩 **按需加载** | 可选功能关闭时零请求、零 DOM、零主包体积 |
| 🔐 **文章加密** | 文章 / 瞬间 / 相册支持密码保护 |
| ♿ **可访问性** | SSR 优先、键盘友好、带无障碍与视觉回归测试 |
| 🤖 **AI Skills** | `Site/.agents/skills/` 内置开发与写作技能，编码助手自动发现 |

## 仓库结构

```
UX459Blog/
├── README.md              ← 你正在读的
├── LICENSE                ← MIT 许可（保留原始版权声明）
├── DESIGN.md              ← 设计取舍与视觉语言
├── AGENTS.md · INDEX.md · CONTRIBUTING.md · CHANGELOG.md
├── docs/                  ← 架构与规范文档
├── rules/                 ← 项目规则（编码、a11y、性能、视觉回归）
├── .agents/skills/        ← AI Skills（开发与写作技能）
├── .github/               ← CI / 部署工作流模板（路径需按 Site/ 调整）
├── artifacts/             ← 打包产物
└── Site/                  ← 站点源码（Astro 项目根）
    ├── src/
    │   ├── config/        ← 站点、侧栏、评论、音乐… 全部配置
    │   ├── components/    ← 组件（原子化分层）
    │   ├── layouts/       ← 页面骨架
    │   ├── pages/         ← 路由与页面
    │   ├── content/       ← 文章与相册等 Markdown 内容
    │   ├── data/          ← 友链、追番、项目等数据
    │   ├── i18n/          ← 10 套界面语言
    │   ├── integration/   ← Astro 集成（配置的唯一真实来源）
    │   └── user/          ← 你的个性化覆盖
    ├── public/            ← 静态资源、头像、横幅、封面
    ├── scripts/           ← 内容同步、字体子集、检查、发布脚本
    ├── tests/             ← Playwright 与 Node 测试
    ├── astro.config.mjs   ← 只挂集成，不写配置
    ├── package.json
    └── pnpm-lock.yaml
```

> 所有命令都在 **`Site/`** 目录下执行。

## 快速开始

```bash
# 环境：Node.js ≥ 26.13.0、pnpm 11.28.2
cd Site
corepack enable        # 让 pnpm 版本随 packageManager 自动切换
pnpm install
pnpm dev               # http://localhost:4321
```

构建与预览：

```bash
pnpm build             # 内容同步 → astro build → pagefind 索引 → 字体检查
pnpm preview
```

## 常用命令

| 命令 | 作用 |
| --- | --- |
| `pnpm dev` | 启动开发服务器 |
| `pnpm new-post <文件名>` | 新建文章 |
| `pnpm check` | Astro 诊断 |
| `pnpm type-check` | TypeScript 类型检查 |
| `pnpm lint` / `pnpm format` | Biome 检查 / 格式化 |
| `pnpm check:manifest` | 校验组件清单与技能包 |
| `pnpm design:lint` | 设计规范检查 |
| `pnpm test` | Playwright 测试 |
| `pnpm build` | 生产构建到 `dist/` |
| `pnpm lighthouse` | 桌面端生产环境审计 |
| `pnpm content:status` | 内容源同步状态 |

## 深度定制入口

| 文件 | 你能改什么 |
| --- | --- |
| `Site/src/config/siteConfig.ts` | 站点 URL、标题、语言、动态配色、横幅、纹理、目录、favicon |
| `Site/src/config/profileConfig.ts` | 作者资料与社交链接 |
| `Site/src/config/navBarConfig.ts` | 顶部导航 |
| `Site/src/config/sidebarConfig.ts` | 侧栏布局、组件、页面过滤 |
| `Site/src/config/postListConfig.ts` | 分页与列表 / 网格呈现 |
| `Site/src/config/articleConfig.ts` | 更新提示、相关文章、分享 |
| `Site/src/config/commentConfig.ts` | Twikoo / Giscus / Waline 评论 |
| `Site/src/config/musicConfig.ts` | 本地 / 自定义 / Meting / 混合音乐源 |
| `Site/src/config/animeConfig.ts` | 追番页与数据源 |
| `Site/src/config/momentsConfig.ts` | 瞬间数据源 |
| `Site/src/user/` | 覆盖层，放你自己的配置与组件 |
| `Site/public/` | 头像、横幅、封面等静态资源 |
| `Site/src/content/`、`Site/src/data/` | 文章与个人数据 |

配置契约见 [`Site/src/config/README.md`](./Site/src/config/README.md)，设计系统见 [`docs/m3e-standard.md`](./docs/m3e-standard.md)。

> ⚠️ 别忘了把 `Site/src/config/siteConfig.ts` 里的 `site`（当前仍是占位域名）换成你自己的域名，并确认 `base` 与部署路径一致。

## 写一篇文章

文章位于 `Site/src/content/posts/`，支持 Markdown 与 MDX：

```yaml
---
title: 我的第一篇文章
published: 2026-08-26
description: 在列表和元信息中展示的摘要。
image: ./cover.svg
tags: [Astro, 笔记]
category: 写作
draft: false
---
```

常用可选字段：`updated`、`pinned`、`hidden`、`comment`、`lang`、`encrypted`、`password`、`passwordHint`、`hideHomeContent`。
`hidden: true` 会让文章从所有列表、订阅、搜索与 sitemap 中消失，但页面仍可通过链接访问，见 [`hidden-posts.md`](./docs/hidden-posts.md)。

## 部署

```bash
cd Site
pnpm install --frozen-lockfile
pnpm check && pnpm type-check && pnpm check:manifest
pnpm build     # 产物：Site/dist
```

- 部署到域名根：`base` 保持 `"/"`。
- 部署到子路径（如 GitHub Pages 的 `https://<用户>.github.io/UXUI/`）：`base` 设为 `"/UXUI"`，`site` 设为 `https://<用户>.github.io`。
- 静态托管（Vercel / Netlify / GitHub Pages / 自己的服务器）均可，构建命令放在 `Site/`，输出目录 `dist`。
- `.github/workflows/deploy.yml.example` 是工作流模板（因源码已移入 `Site/`，启用前记得把 `working-directory` 等路径改成 `Site`）。

## 文档地图

| 文档 | 内容 |
| --- | --- |
| [`INDEX.md`](./INDEX.md) | 全部文档索引 |
| [`DESIGN.md`](./DESIGN.md) | 设计取舍与视觉语言 |
| [`AGENTS.md`](./AGENTS.md) | 给 AI 助手的工程约定 |
| [`rules/`](./rules) | 编码规则、a11y、性能、视觉回归 |
| [`docs/m3e-standard.md`](./docs/m3e-standard.md) | M3E Token 与组件标准 |
| [`docs/atomic-structure.md`](./docs/atomic-structure.md) | 组件分层与依赖规则 |
| [`docs/markdown-extensions.md`](./docs/markdown-extensions.md) | Markdown 插件与样式契约 |
| [`docs/sidebar-system.md`](./docs/sidebar-system.md) | 侧栏编排与 Swup 同步 |
| [`docs/on-demand-loading.md`](./docs/on-demand-loading.md) | 可选功能零开销 |
| [`docs/font-system.md`](./docs/font-system.md) | 字体配置与生产子集化 |
| [`docs/content-separation/README.md`](./docs/content-separation/README.md) | 内容与主题分仓模式 |
| [`docs/npm-package-mode.md`](./docs/npm-package-mode.md) | npm 包模式与覆盖机制 |

## 许可与致谢

- 本项目以 **MIT** 协议发布，完整条款见 [`LICENSE`](./LICENSE)；原始版权声明按协议保留。
- UXUI 的源头是 [`Shirone`](https://github.com/LyraVoid/Shirone)（作者 [matsuzaka-yuki](https://github.com/matsuzaka-yuki)），而 Shirone 又起步于 [Fuwari](https://github.com/saicaca/fuwari)（作者 [saicaca](https://github.com/saicaca)）的一次重构。感谢上游的基石。
- 品牌、文案与结构已按自用需求改写；上游仓库的在线文档 / npm 包 / 内容仓与本仓库不再对应，遇到差异以 `Site/` 内的代码与 `docs/` 为准。
