# 知行学 · ZhiXing Learn

教育 AI Agent 学习平台官网（营销层 + 内容层），**文案、品牌、插画、配色全部原创**，
不含任何第三方素材。

> 定位：面向学生 / 教师 / 家长的教育 AI Agent 学习平台
> 核心叙事：目标规划 → 学习闭环 → 双语辅导 → 教学助手 → 桌面端
> 品牌：知行学（ZhiXing Learn）· 示例域名 `zhixing-learn.example.com`

---

## 快速开始

```bash
npm install          # 国内网络建议：npm install --registry=https://registry.npmmirror.com
npm run dev          # 开发：http://localhost:3000
npm run build        # 生产构建（全部路由 SSG）
npm start            # 生产预览
```

要求：Node.js 20+（开发环境实测 Node 22）。

## 部署（GitHub Pages）

线上地址：https://cheung2222.github.io/zhixing-learn/

当前采用 **`gh-pages` 分支直发**（仓库 Pages 设置：Source = Deploy from a branch，分支 `gh-pages`，目录 `/`）。更新站点：

```bash
EXPORT=1 npm run build    # 静态导出到 out/（子路径 /zhixing-learn，GitHub Pages 项目页）
# 将 out/ 内容推送到 gh-pages 分支（需带 .nojekyll 文件，否则 _next/ 资源会被 Jekyll 忽略）
```

`.github/workflows/deploy-pages.yml` 为 GitHub Actions 自动部署工作流（`EXPORT=1` 构建 + deploy-pages），
当前未启用（Pages 源为分支直发）；如需切回自动部署，把 Pages 源改回 GitHub Actions 即可。

## 技术栈

| 项 | 选型 |
|---|---|
| 框架 | Next.js 16（App Router）+ React 19 + TypeScript |
| 样式 | Tailwind CSS v4 + CSS 变量设计令牌（明暗双主题） |
| 渲染 | 全站 SSG（`generateStaticParams` 数据驱动生成） |
| 组件 | 自建（导航、卡片、对比表、FAQ 手风琴、播放器外壳） |
| 字体 | 系统中文字体栈（无 Web 字体依赖） |

## 信息架构 / 路由

| 分组 | 路径 | 说明 |
|---|---|---|
| 首页 | `/` | 7 区块：Hero → 演示 → 理念 → 工具卡 → 学科矩阵 → 对比表 → CTA |
| 功能页 | `/feature/{workspace,language-tutor,school-mode}` | 同构模板 + 配置驱动 |
| 课程 | `/courses`、`/courses/{subject}` × 16 | 学科总览 / 子分类分组列表 |
| 课程详情 | `/c/{subject}/{course}`、`/c/{subject}/{course}/{chapter}` | **三级路由**（课程 → 章节，支持更深层级） |
| 资源 | `/textbooks`、`/videos`、`/interactives`、`/article`（+ 详情） | 教材 / 视频 / 互动 / 文章 |
| 商业 | `/pricing`、`/download`、`/download/{platform-arch}` | 月/年切换、平台自动识别 |
| 支持 | `/about`、`/docs`、`/docs/{slug}` | 关于、文档 |
| 法务 | `/privacy`、`/terms`、404 | 隐私、条款、未找到页 |

## 数据驱动生成（关键设计）

内容页**不允许手写**。页面全部由模板 + 数据渲染：

```
src/data/
├── site.ts        # 品牌、导航、首页文案、对比表
├── subjects.ts    # 16 个学科（slug / 中英标签 / 封面色）
├── courses.ts     # 课程目录：学科 → 子分类 → 课程 → 章节（示例数据）
├── resources.ts   # 教材 / 视频 / 互动 / 文章（示例数据）
├── features.ts    # 3 个功能落地页配置（Hero/价值段/FAQ）
├── plans.ts       # 套餐与价格
└── releases.ts    # 桌面端版本、安装步骤
```

**扩充内容的正确姿势**：只改 `src/data/*`（或替换成 CMS / 数据库），路由与模板不动。
当前示例数据约 100+ 课程、24 条资源；接真实数据后可平滑扩展到数万页（每页均由
`generateStaticParams` + 数据渲染生成，已验证）。

## 设计令牌

- 主色：青瓷绿 `#0D9488`（暗色 `#2DD4BF`）
- 强调色（手绘涂鸦）：琥珀 `#F59E0B`
- 底色：暖近白 `#FBFBF9` / 暗色 `#0B1F22`
- 圆角：卡片 20–28px，按钮胶囊
- 明暗主题：`localStorage` 持久化 + 首屏防闪白脚本；`prefers-reduced-motion` 降级

令牌集中在 `src/app/globals.css`（`:root` / `.dark` / `@theme inline`），改一处全站生效。

## 组件清单

- `components/layout/`：Navbar（胶囊导航 + 下拉 + 移动菜单 + 主题切换）、Footer（备案占位）
- `components/ui/`：Button、SectionHeading、Accordion（`aria-expanded`）、Reveal（滚动进场）、VideoShell
- `components/home/`：Hero（含插画 SVG、3 个悬浮气泡、手绘箭头）、DemoVideo、Philosophy、ToolCards、SubjectGrid、ComparisonTable（移动端转卡片）、EndCTA
- `components/course/`：SubjectCard、CourseCard
- `components/resource/`：ResourceCard、ResourceListPage、ResourceDetail
- `components/pricing/`：PricingCards（月/年切换，年付省 20%）
- `components/download/`：DownloadPanel（平台/架构自动识别 +「这台电脑」标记 + 安装 Tab）

## 合规说明（上线前必读）

1. **原创**：站名、Logo、文案、插画、配色均为原创设计，不含任何第三方素材。
2. **对比表**：仅做「产品形态」层面的品类对比（通用 AI 聊天 / 录播网课 / 搜题 App），
   不针对具体商业品牌作贬损性表述；页面附「以各产品实际功能为准」说明。
3. **上线前替换占位**：
   - 页脚 ICP / 公安备案号（`src/data/site.ts` → `beian`）
   - 联系邮箱（`src/app/about/page.tsx`、`src/app/privacy/page.tsx`）
   - 隐私政策 / 服务条款需法务审核（现为示例文本）
   - 下载链接现指向占位路由，接入真实安装包与 SHA-256
4. **境内部署**需完成 ICP 备案后再绑定域名。

## 项目结构

```
zhixing-learn/
├── src/
│   ├── app/            # 路由页面（App Router）
│   ├── components/     # 布局 / UI / 业务组件
│   ├── data/           # ★ 内容与配置（数据驱动生成）
│   └── lib/            # 工具函数
├── public/             # 静态资源
└── next.config.ts
```

## 开发备忘

- 关闭了 Next 16 默认的 `cacheComponents` 实验特性：内容站用标准 SSG 预渲染更合适。
- 页脚年份为常量（`copyrightYear`），避免预渲染不确定性。
- 课程 slug 为稳定 ASCII（由 `courses.ts` 的 slug 生成逻辑维护）。
- 学科 slug 刻意使用规范英语（`physics` / `chinese` / `economics`），无历史链接包袱。
