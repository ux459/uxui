# 动效库规范（M3E）— UXUI 主题

> 记录站内动效令牌、动画插件与降级约定。新增动效先读本文档，
> 动画插件放在 `src/utils/motion.ts`，回归测试放在 `tests/site/motion.spec.ts`。

---

## 1. 动效令牌

统一引用设计令牌，禁止散落的 `0.3s` / `linear` 等硬编码：

| 令牌 | 值 | 用途 |
|---|---|---|
| `--m3e-duration-short` | 150ms | hover/focus、状态色 |
| `--m3e-duration-medium` | 250ms | 指示器滑动、面板开关 |
| `--m3e-duration-long` | 400ms | 大位移/抽屉 |
| `--m3e-easing-standard` | `cubic-bezier(0.2, 0, 0, 1)` | 通用 |
| `--m3e-easing-emphasized-decelerate` | `cubic-bezier(0.05, 0.7, 0.1, 1)` | 进入/展开 |
| `--m3e-easing-emphasized-accelerate` | `cubic-bezier(0.3, 0, 0.8, 0.15)` | 退出/收起 |
| `--m3e-duration-entrance` | 820ms | 入场动效标准时长 |
| `--m3e-duration-entrance-long` | 1000ms | 入场动效加长时长（tilt 等 3D 变体） |
| `--m3e-easing-expressive` | `cubic-bezier(0.16, 1, 0.3, 1)` | 入场/大幅位移 |
| `--m3e-easing-overshoot` | `cubic-bezier(0.34, 1.4, 0.64, 1)` | 过冲弹性 |

## 2. 动效降级（Reduce Motion）

站内两套开关，动画一律遵守：

- **系统**：`prefers-reduced-motion: reduce` 媒体查询；
- **站点手动**：`html.motion-reduced`（设置面板「Reduce motion」开关）。

统一用 `prefersReducedMotion()`（`src/utils/motion.ts`）检测，降级时动画直接到位、不播过渡。

## 3. 动画插件（最小补丁）

`src/utils/motion.ts` 提供可复用 Svelte action，声明式接入，无业务侵入：

### `use:collapse` — 展开/折叠（高度 0↔auto）

```svelte
<div use:collapse={{ open: expanded }}>
  <!-- 折叠内容始终渲染，由插件控制高度与 overflow -->
</div>
```

- 高度动画用 **WAAPI** 驱动（`element.animate`）：可取消、无逐帧 rAF 开销，结束归位 `auto`；
- `prefersReducedMotion()` 命中时直接切换高度、跳过动画；
- 参数 `duration` 可覆盖时长（默认 240ms，M3 emphasized-decelerate）。

适用：年份折叠、手风琴、下拉面板等。新增同类动效优先复用本插件，不要各自造轮子。

### `revealIn` / `fadeOutThenHide` / `flipFromRect` — 集合变更原语（非 Svelte）

Svelte action 之外的元素级函数（SideBar 的 pages 过滤等场景按需组合），
与 action 同一套曲线、时长令牌与降级约定：

```ts
import { fadeOutThenHide, flipFromRect, revealIn } from "@utils/motion";

// 变更前记录位置 → 退场原地淡出（150ms short，accelerate）让出布局后隐藏
const rects = new Map(items.map((el) => [el, el.getBoundingClientRect()]));
await Promise.all(exiters.map((el) => fadeOutThenHide(el)));

// 切换 hidden / 移动元素后：留存元素从旧位置 FLIP 到新位置（250ms medium，emphasized）
for (const el of survivors) flipFromRect(el, rects.get(el)!);
// 入场元素淡入上移（250ms medium，decelerate），多个时 delay 递增做阶梯
enterers.forEach((el, i) => revealIn(el, { delay: i * 50 }));
```

- **退场先淡出再隐藏**：淡出期间元素仍占布局，位移 FLIP 才有正确的起点；
- `flipFromRect` 同时是文章列表 list↔grid 重排（`layout-mode.ts` 的
  `flipToMode`，400ms long）的共享实现；
- 快速连续变更时调用方需做代际保护（旧回调在 `await` 恢复点作废），
  参见 `SideBar.astro` 的 `syncSidebarPages`。

## 3.5 入场动效系统（`data-entrance`）

全站组件的大幅阶段性入场，由 `src/styles/entrance.css` + `src/utils/entrance.ts` 组成：

- **声明式标记**：根节点写 `data-entrance="rise|tilt|zoom|pop|left|right|mask|text|drop|drift"`，
  可选 `data-entrance-delay="120"`（ms）显式延迟；
- **触发**：`IntersectionObserver`（`rootMargin: 0px 0px -8% 0px`）观察，进入视口写入
  `data-entrance-state="entered"` 并设置 `--entrance-delay`；状态用 data 属性记录，
  避免 Svelte hydration 重写 class 丢失；
- **等待态几何中性**：`[data-entrance]` 未入场时只设 `opacity: 0`，位移/旋转/
  `clip-path` 全部写在关键帧 0% 并由 `animation-fill-mode: backwards` 在
  `--entrance-delay` 期间维持。否则 `mask` 的 `clip-path: inset(0 0 100% 0)`
  或大幅 `transform` 会让 IntersectionObserver 判定相交面积为 0，首屏标题
  文字不触发入场、必须滚动一下才出现；运行时另在启动与动态节点插入后各补
  一次 `flushScrollCheck()`；
- **只动合成属性（性能红线）**：关键帧只用 `opacity` / `transform` /
  `clip-path`，**不再使用 `filter: blur()`**（模糊要对每帧的整块渲染表面做离屏
  后处理，移动端 GPU 填充率吃不住，观感就是动画一卡一卡的，而同一时间滚动和
  动态壁纸这类纯合成动画仍然流畅）。等待态也**不加 `will-change`**（几十个元素
  常驻合成层会挤爆 GPU 内存），标题入场**不逐帧改 `letter-spacing`**（触发重排）；
- **阶段式级联**：同批进入的元素按 DOM 顺序 70ms 递增（`STAGGER_MS`，最多 8 级），
  显式 delay 优先；
- **变体幅度**（关键帧 0%）：`rise`（+5.5rem 下移、scale 0.88、rotateX 10°）、
  `tilt`（rotateX 22°）、`zoom`（scale 0.62）、`pop`（scale 0.35、rotate -8°）、
  `left/right`（∓8rem 横移、rotate、scale 0.92；窄屏 ≤767px 自动改为 +4.5rem 竖向落位、
  ±5° 旋转、scale 0.85，避免整宽卡片横移把移动端布局视口撑宽）、`mask`（clip-path 自上而下揭开）、
  `text`（+3.5rem）、`drop`（-5rem 自上而下，导航栏用）、
  `drift`（只位移缩放、不控制 opacity，留给自带低透明度装饰，如 404 水印）；
- **Markdown 自动分块**：`.custom-md[data-markdown-entrance]` 的直接子块运行时自动分配
  `mask`（标题）/`rise`（pre/figure/table/div/blockquote）/`text`（其余）；
- **滚动驱动**：支持 `animation-timeline: scroll()` 的浏览器上，首页 Banner 媒体随滚动
  放大至 1.24（`m3e-banner-scroll-media`），Banner 文案上移缩小并淡出
  （`m3e-hero-copy-scroll`，0→88vh）；
- **降级**：`html.motion-ready` 由 Layout 头部内联脚本在非 reduced 时添加（5s 内运行时
  未接管自动移除；慢网络下运行时接管后仍会重新挂上 `motion-ready` 并正常播放入场，保证无 JS / 脚本异常时内容直接可见）；系统/站点 Reduce Motion 不加
  隐藏态并立即 `revealNow`；关键帧只动 opacity/transform/clip-path，结束
  `backwards` 释放，不占用 hover transform；
- **横向溢出防护**：`html, body { overflow-x: clip }`，入场横向位移/旋转/滚动缩放不会产生
  可滚动横向溢出，移动端不会出现整页缩小、右侧露背景条；
- **跳滚补漏**：快速滚动（键盘 End、拖滚动条）可能让中间元素从未与视口相交，滚动帧
  补一次位置检查（`flushScrollCheck`），凡已滚过视口上沿或正在视口内的元素按 DOM
  顺序立即入场，保证内容永不因跳滚而丢失；
- **Swup / 过滤重建**：MutationObserver + `swup:content:replace` / `swup:page:view`
  重扫新增节点，Svelte 过滤/分页重建的元素同样入场。

适用：卡片、区块标题、侧栏 widget、文章页各分节、Markdown 正文块、页脚。
新增页面区块时优先复用该系统，不要再手写一次性入场 keyframes。

## 4. 性能约定

- 关键帧只用合成属性（opacity / transform / clip-path），不要用 filter: blur()（离屏模糊后处理在移动端会掉帧）；
- 优先 CSS transition / WAAPI，避免逐帧 `requestAnimationFrame` 手写补间；
- 动效只作用于 `transform` / `opacity` / 一次性高度动画，不长期持有布局；
- 折叠动画读取一次 `scrollHeight`（单帧布局），结束后清除内联高度；
- `destroy` 中取消进行中的动画并还原内联样式。

## 5. 回归测试

友链与番剧分页复用 `.m3-state-layer` 的 hover / focus / pressed 反馈、短时颜色过渡和
`reveal` 入场；本地筛选与翻页立即更新，不人为延迟或显示全列表 loading。跨路由等待
继续使用 `RouteProgress`，在成功、取消、失败、超时出口清理。头像和封面复用 `Skeleton`
提供固定尺寸的局部占位，图片成功后短时淡入，失败后显示原有占位；不阻塞文字和分页。
系统与站点的 Reduce Motion 均直接到位。分页相关场景在
`tests/site/list-pagination.spec.ts` 覆盖。

`tests/site/motion.spec.ts` 锁定：

- **归档页折叠动画**（`collapse`）：正常模式展开/收起播放高度过渡（动画期间为中间值）；
  Reduce Motion 直接到位（无中间值）；`aria-expanded` 与折叠内容正确。
- **侧栏 pages 过滤**（集合变更原语，经 swup 导航触发）：首页↔文章页双向导航后
  stats 包装层 hidden 切换正确、留存 widget 保持可见；Reduce Motion 走瞬切路径。
  swup 触发时机不可控，不做动画中间值采样（避免 flake），锁定终态。
- **入场动效（`data-entrance`）**：首屏元素进入视口后播 `m3e-entrance-*` 动画
  （中间帧 opacity/transform 为中间值）；同批元素按 DOM 顺序 70ms 级联
  （`--entrance-delay` 递增）；动画结束回到终态可见；键盘 End 跳滚到底后
  无可见尺寸的元素停留在隐藏态（跳滚补漏）；Reduce Motion 下全部元素立即
  可见且无动画。

新增动效组件时，在此文件追加对应场景。
