# Shotcut 中文站

根据 [mltframework/shotcut](https://github.com/mltframework/shotcut) 制作的 Shotcut 中文介绍与下载站。整站以「时间线」为设计主线：首屏底部的时间线既是视觉元素，也是章节导航；工作台提供四个可以直接上手试的功能演示。

- 在线地址：<https://shotcut.ndjp.net>
- 代码仓库：<https://github.com/bbylw/shotcut-cn>

## 技术栈

- **Vite+ 1.11.1**：统一管理开发、构建、格式化、Lint 与类型检查（Vite 8.4 + Rolldown、Oxlint、Oxfmt）
- **React 19.3** + **TypeScript 7.1**
- **Node.js 26 LTS** + **pnpm 12.30**（版本由 `package.json` 的 `devEngines` 约束，依赖版本在 `pnpm-workspace.yaml` 的 catalog 中统一）
- **lucide-react**：界面图标
- **Fontsource 自托管字体**：得意黑 Smiley Sans（标题）、Noto Sans SC Variable（正文）、Geist Mono Variable（时间码与等宽信息）
- 纯 CSS 设计系统，不依赖 UI 组件库

## 本地运行

需要 Node.js 26 LTS 与 pnpm 12.30+。安装依赖后，`vp` 会从本地 `node_modules/.bin` 调用，无需全局安装。

```bash
pnpm install
pnpm dev        # 启动开发服务器
pnpm build      # 类型检查并构建到 dist/
pnpm preview    # 预览生产构建
pnpm lint       # Oxlint 检查
pnpm exec vp check   # 格式、Lint、类型一起检查；加 --fix 可自动修复格式
```

## 页面结构

1. **首屏**：版本提示、主标题、真实 Shotcut 界面截图与可点击的时间线导览
2. **功能亮点**：原生时间线（可播放、可拖动播放头的小演示）、4K/8K 与 HDR、滤镜、音频、字幕与素材
3. **工作台**：剪辑、调色、混音、导出四个步骤，每个步骤都有可交互的界面示意
   - 剪辑：播放时间线或用播放头拖动
   - 调色：左右拖动分隔线对比调色前后
   - 混音：打开「自动闪避」，观察音乐轨道自动压低
   - 导出：切换预设并试跑一次模拟导出
4. **格式与规格**：格式跑马灯与规格清单
5. **下载**：自动识别系统，提供 Windows、macOS、Linux 的官方发布包链接与校验文件
6. **常见问题**：手风琴问答
7. **页脚**：站内导航、官方资源与许可说明

所有演示均为界面示意，不会生成文件，也不代表真实导出速度。

## 目录

```text
public/
  CNAME                       GitHub Pages 自定义域名
  favicon.svg                 Shotcut 官方标识
  images/
    shotcut-main.webp         首屏界面截图（来自 Shotcut 官方）
    grade-frame.webp          调色对比用画面（裁自同一张官方截图）
src/
  App.tsx                     页面组装、工作台步骤与时间线联动
  data/site.ts                版本、下载链接、步骤、规格、问答等全部内容数据
  lib/asset.ts                相对资源路径（兼容域名根路径与子路径）
  lib/hooks.ts                入场显示、滚动进度、当前章节
  components/
    Nav.tsx                   吸顶导航与移动端菜单
    Hero.tsx                  首屏文案与监视器视觉
    HeroTimeline.tsx          时间线章节导航
    ScrubTimeline.tsx         可播放、可拖动的时间线演示
    Features.tsx              功能 Bento 网格
    Workbench.tsx             四个工作台步骤及各自演示
    Formats.tsx               格式跑马灯与规格表
    Download.tsx              下载面板与系统识别
    Faq.tsx                   常见问题
    Footer.tsx                页脚
  styles/                     按区块拆分的样式与响应式规则
```

## 更新版本或下载链接

版本号、发布日期、下载地址、说明文案都集中在 `src/data/site.ts`。发布新版本时，修改顶部的 `SITE.version`、`SITE.releaseTag`、`SITE.releaseDate`，再更新 `PLATFORMS` 中的文件名与大小即可。

## 设计说明

- 配色取自 Shotcut 标识与剪辑界面：墨黑 `#0A0E11`、纸张米白 `#F1EEE5`、荧光黄绿 `#C9F25B`、时间线珊瑚红 `#FF7166`、轨道青 `#2BB6C9`
- 中文标题使用得意黑（OFL），正文使用思源黑体 Noto Sans SC（OFL），时间码使用 Geist Mono（OFL）
- 正文按标点断行，避免把一个词拆到两行
- 支持键盘操作、可见焦点、屏幕阅读器标签、`prefers-reduced-motion` 减少动态效果
- 响应式覆盖 320px 到 1440px 以上宽度

## 内容来源与声明

- 功能、规格、版本与下载地址核对自 [Shotcut GitHub 仓库](https://github.com/mltframework/shotcut)、[官方功能页](https://www.shotcut.org/features/) 与 [官方下载页](https://www.shotcut.org/download/)（版本 `v26.11.15`，2026-11-16 发布）
- 界面截图与 Shotcut 标识来自 Shotcut 官方项目；Shotcut 采用 GPLv3 许可，名称与标识归其权利人所有
- 本站是非官方中文介绍站，与 Meltytech, LLC 无隶属关系
- 字体文件通过 Fontsource 打包，遵循各自的 SIL Open Font License

## 部署

站点通过 GitHub Pages 自动部署，推送到 `main` 分支即触发 [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)：

1. 使用 pnpm 12.30 与 Node.js 26 LTS 安装依赖并执行 `pnpm build`
2. 将 `dist/` 作为 Pages 产物上传并发布到 `github-pages` 环境
3. `public/CNAME` 固定自定义域名为 `shotcut.ndjp.net`；DNS 使用指向 GitHub Pages 的 4 条 A 记录（`185.199.108.153`、`185.199.109.153`、`185.199.110.153`、`185.199.111.153`）

Vite 的 `base` 设为 `./`，因此同一份产物既能运行在自定义域名根路径，也能运行在 `bbylw.github.io/shotcut-cn/` 子路径。`dist/` 全部是静态文件，站点只用锚点导航，不需要服务端路由。

`pnpm build` 生成的 `dist/` 也可以直接部署到任意其他静态托管服务。
