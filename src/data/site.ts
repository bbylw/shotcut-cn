export const SITE = {
  name: "Shotcut 中文站",
  version: "26.11.15",
  releaseTag: "v26.11.15",
  releaseDate: "2026-11-16",
  repo: "https://github.com/mltframework/shotcut",
  official: "https://www.shotcut.org/",
  features: "https://www.shotcut.org/features/",
  releaseNotes: "https://www.shotcut.org/download/releasenotes/",
  roadmap: "https://www.shotcut.org/roadmap/",
  forum: "https://forum.shotcut.org/",
  transifex: "https://explore.transifex.com/ddennedy/shotcut/",
  stars: "16k+",
} as const;

const releaseBase = `${SITE.repo}/releases/download/${SITE.releaseTag}`;

export const releaseFile = (file: string) => `${releaseBase}/${file}`;

export type StepId = "edit" | "grade" | "mix" | "export";

export interface WorkflowStep {
  id: StepId;
  index: string;
  label: string;
  navLabel: string;
  summary: string;
  description: string;
  points: string[];
  timecode: string;
}

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    id: "edit",
    index: "01",
    label: "剪辑",
    navLabel: "剪辑",
    summary: "把素材放上时间线，剩下的事交给直觉。",
    description:
      "无需导入，拖进来就能剪。多轨时间线、波纹删除、三点编辑和代理编辑，让长片也保持顺滑。",
    points: ["原生时间线，打开即剪", "波纹删除、插入与覆盖", "低分辨率代理，拖动不卡顿"],
    timecode: "00:06:12",
  },
  {
    id: "grade",
    index: "02",
    label: "调色",
    navLabel: "调色",
    summary: "三个色轮，把画面调到刚好。",
    description:
      "用阴影、中间调和高光色轮校正白平衡，再用 3D LUT、HSL 与遮罩细修。拖动分隔线，直接看前后差别。",
    points: ["三向色轮与吸管白平衡", "3D LUT、HSL 与遮罩", "关键帧与缓动曲线"],
    timecode: "00:14:03",
  },
  {
    id: "mix",
    index: "03",
    label: "混音",
    navLabel: "混音",
    summary: "让对白清楚，让音乐有呼吸。",
    description:
      "每条轨道都有独立的音量、声像与电平表。压缩、降噪、均衡和自动闪避，都在时间线上完成。",
    points: ["多轨混音与响度表", "降噪、压缩、均衡与限制器", "对白自动闪避背景音乐"],
    timecode: "00:19:21",
  },
  {
    id: "export",
    index: "04",
    label: "导出",
    navLabel: "输出",
    summary: "选好预设，把时间交给进度条。",
    description:
      "从 H.264 到 HEVC 10-bit、ProRes 与 WebM，按平台挑一个预设。也可以只导出一段范围，或批量渲染整个播放列表。",
    points: ["H.264、HEVC、ProRes 与 WebM", "硬件加速编码与批量队列", "按区间或整个播放列表导出"],
    timecode: "00:27:08",
  },
];

export interface MarqueeRow {
  items: string[];
  direction: "left" | "right";
  variant: "solid" | "outline";
}

export const MARQUEE_ROWS: MarqueeRow[] = [
  {
    items: ["MP4", "MOV", "MKV", "WebM", "ProRes", "DNxHD", "AV1", "HEVC", "H.264", "VP9"],
    direction: "left",
    variant: "solid",
  },
  {
    items: ["HDR10", "HLG", "10-bit", "4K", "8K", "360°", "SRT", "VTT", "ASS", "Lottie", "Rive"],
    direction: "right",
    variant: "outline",
  },
];

export interface SpecRow {
  label: string;
  value: string;
  detail: string;
}

export const SPEC_ROWS: SpecRow[] = [
  {
    label: "分辨率",
    value: "最高 8K",
    detail: "同一项目里可以混合不同分辨率与帧率，不必先把素材统一转码。",
  },
  {
    label: "色彩",
    value: "10-bit + HDR",
    detail: "HDR10（PQ）与 HLG，支持 HDR 到 SDR 的色调映射和线性色彩处理。",
  },
  {
    label: "画面",
    value: "GPU 加速",
    detail: "OpenGL 16 位浮点处理与硬件编解码，另有 360° 视频、稳定和运动跟踪。",
  },
  {
    label: "格式",
    value: "FFmpeg 全系",
    detail: "主流音视频、图片序列、带 Alpha 通道的视频，以及 Lottie、Rive 与 After Effects 动画。",
  },
  {
    label: "字幕",
    value: "原生的",
    detail: "导入 SRT、VTT、ASS 与 SSA，在时间线上编辑、预览，再烧录进画面或单独导出。",
  },
  {
    label: "素材",
    value: "随装随用",
    detail: "内置表情、音效、文字、转场与图形素材，界面支持自由停靠和深色、浅色主题。",
  },
];

export type PlatformId = "windows" | "macos" | "linux";

export interface DownloadLink {
  label: string;
  href: string;
  meta: string;
  external?: boolean;
}

export interface Platform {
  id: PlatformId;
  label: string;
  requirement: string;
  primary: DownloadLink;
  others: DownloadLink[];
}

export const PLATFORMS: Platform[] = [
  {
    id: "windows",
    label: "Windows",
    requirement: "Windows 10（1809 及以上）或 Windows 11",
    primary: {
      label: "下载 Windows 安装版",
      href: releaseFile("shotcut-win64-26.11.15.exe"),
      meta: "64 位 · 安装程序 · 约 136 MB",
    },
    others: [
      {
        label: "便携版 ZIP",
        href: releaseFile("shotcut-win64-26.11.15.zip"),
        meta: "约 187 MB，解压即用",
      },
      {
        label: "ARM 安装版",
        href: releaseFile("shotcut-win_ARM-26.11.15.exe"),
        meta: "约 113 MB，适合骁龙本",
      },
      {
        label: "Microsoft Store",
        href: "https://www.microsoft.com/store/apps/9PLNFFL3P6LR",
        meta: "自动更新",
        external: true,
      },
    ],
  },
  {
    id: "macos",
    label: "macOS",
    requirement: "macOS 12 及以上 · 通用二进制，支持 Intel 与 Apple 芯片",
    primary: {
      label: "下载 macOS 通用版",
      href: releaseFile("shotcut-macos-26.11.15.dmg"),
      meta: "通用 DMG · 约 201 MB",
    },
    others: [
      {
        label: "未签名构建",
        href: releaseFile("shotcut-macos-unsigned-26.11.15.dmg"),
        meta: "约 285 MB，可自行修改",
      },
      {
        label: "旧版本下载",
        href: "https://github.com/mltframework/shotcut/releases/",
        meta: "适用于 macOS 11 及更早系统",
        external: true,
      },
      {
        label: "安装说明",
        href: `${SITE.official}download/`,
        meta: "查看官方下载说明",
        external: true,
      },
    ],
  },
  {
    id: "linux",
    label: "Linux",
    requirement: "64 位 Mint 21+、Ubuntu 22.04+、Debian 12+、Fedora 36+ 等",
    primary: {
      label: "下载 Linux AppImage",
      href: releaseFile("shotcut-linux-x86_64-26.11.15.AppImage"),
      meta: "AppImage · 约 206 MB",
    },
    others: [
      {
        label: "便携版 tar 包",
        href: releaseFile("shotcut-linux-x86_64-26.11.15.txz"),
        meta: "约 147 MB，解压后运行",
      },
      {
        label: "Flathub",
        href: "https://flathub.org/apps/details/org.shotcut.Shotcut",
        meta: "自动更新",
        external: true,
      },
      {
        label: "Snap Store",
        href: "https://snapcraft.io/shotcut",
        meta: "自动更新",
        external: true,
      },
    ],
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: "Shotcut 真的完全免费吗？",
    answer:
      "是。Shotcut 采用 GPLv3 开源许可，没有订阅，没有水印，也没有时长限制。你可以下载、使用并分享它。",
  },
  {
    question: "有中文界面吗？",
    answer:
      "有。界面提供简体中文翻译，在「设置 → 语言」中选择简体中文并重启即可。翻译由社区在 Transifex 上共同维护，发现遗漏也可以直接参与修正。",
  },
  {
    question: "为什么打开就能剪，不需要「导入」？",
    answer:
      "Shotcut 直接读取原始素材，不建立私有素材库。项目保存为开放的 MLT XML 文件，素材留在你原来的位置，方便备份、迁移和版本管理。",
  },
  {
    question: "4K、8K 和 HDR 素材能剪吗？",
    answer:
      "能。Shotcut 支持最高 8K 的项目、10-bit 端到端处理、HDR10 与 HLG，还能把 HDR 色调映射到 SDR。剪辑高分辨率素材时，可以先用代理编辑和预览缩放。",
  },
  {
    question: "电脑配置有什么要求？",
    answer:
      "系统方面，Windows 需要 10（1809 及以上）或 11，macOS 需要 12 及以上，Linux 需要主流的 64 位发行版。旧电脑可以开启代理编辑与预览缩放来提升流畅度；处理 4K、8K 或 HDR 素材时，性能较好的显卡会更有余量。",
  },
  {
    question: "可以用 Shotcut 制作商业项目吗？",
    answer:
      "可以。用 Shotcut 制作的视频归你所有，商业成片不要求开源。GPLv3 约束的是 Shotcut 程序本身：如果你修改并分发它，需要按许可公开对应源码。具体条款以 GPLv3 原文为准。",
  },
  {
    question: "如何参与贡献或反馈问题？",
    answer:
      "在 GitHub 上提交 Issue 或 Pull Request；想改进中文翻译，可以前往 Transifex 的 Shotcut 项目；使用问题也可以在官方论坛 forum.shotcut.org 讨论。",
  },
];
