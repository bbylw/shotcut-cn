import type { CSSProperties } from "react";
import { Check, Download } from "lucide-react";
import { SITE, type StepId } from "../data/site";
import { asset } from "../lib/asset";
import { GitHubIcon } from "./icons";
import { HeroTimeline } from "./HeroTimeline";

type ClipId = StepId | "download";

interface HeroProps {
  activeClip: ClipId | null;
  onClipSelect: (id: ClipId) => void;
}

const enterStyle = (order: number) => ({ "--enter": order }) as CSSProperties;

export function Hero({ activeClip, onClipSelect }: HeroProps) {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero-atmosphere" aria-hidden="true">
        <span className="hero-orb hero-orb--teal" />
        <span className="hero-orb hero-orb--lime" />
        <span className="hero-orb hero-orb--coral" />
        <span className="hero-grid-lines" />
      </div>

      <div className="container hero-grid">
        <div className="hero-copy">
          <a
            className="release-pill hero-enter"
            style={enterStyle(0)}
            href={`${SITE.repo}/releases/tag/${SITE.releaseTag}`}
            target="_blank"
            rel="noreferrer"
          >
            <span className="release-dot" aria-hidden="true" />
            <span className="release-version">v{SITE.version} 已发布</span>
            <span className="release-link">
              查看更新 <span aria-hidden="true">↗</span>
            </span>
          </a>

          <h1 id="hero-title" className="hero-title hero-enter" style={enterStyle(1)}>
            把每一帧，
            <br />
            剪成作品<span className="hero-title-dot">。</span>
          </h1>

          <p className="hero-lead hero-enter" style={enterStyle(2)}>
            Shotcut 是一款免费、开源、跨平台的视频编辑器。原生时间线、上百种滤镜、4K/8K 与
            HDR，从第一刀到最后一帧，都在一个窗口里完成。
          </p>

          <div className="hero-actions hero-enter" style={enterStyle(3)}>
            <a className="btn btn-lime btn-lg" href="#download">
              <Download size={19} strokeWidth={2.3} aria-hidden="true" />
              免费下载 Shotcut
            </a>
            <a className="btn btn-ghost btn-lg" href={SITE.repo} target="_blank" rel="noreferrer">
              <GitHubIcon size={19} />
              浏览源代码
            </a>
          </div>

          <ul className="hero-note hero-enter" style={enterStyle(4)}>
            {["永久免费", "无水印", "无时长限制", "支持简体中文"].map((item) => (
              <li key={item}>
                <Check size={14} strokeWidth={2.6} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-visual hero-enter" style={enterStyle(2)}>
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-plate" aria-hidden="true" />

          <figure className="hero-monitor">
            <div className="monitor-bar">
              <span className="monitor-dots" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <span className="monitor-title">节目监视器</span>
              <span className="monitor-file">城市漫游.mlt</span>
              <span className="monitor-tc">00:00:23:17</span>
            </div>
            <div className="monitor-screen">
              <img
                src={asset("images/shotcut-main.webp")}
                width={1900}
                height={1069}
                alt="Shotcut 界面截图：滤镜面板、素材播放列表、画面预览、多轨时间线与音频电平表"
                fetchPriority="high"
                decoding="async"
              />
            </div>
            <figcaption className="sr-only">Shotcut 桌面版工作界面</figcaption>
          </figure>

          <div className="float-card float-format" aria-hidden="true">
            <span>最高支持</span>
            <strong>8K · HDR10</strong>
            <small>10-bit 端到端</small>
          </div>
          <div className="float-card float-save" aria-hidden="true">
            <span className="save-dot" />
            已自动保存
            <small>刚刚</small>
          </div>
        </div>
      </div>

      <HeroTimeline active={activeClip} onSelect={onClipSelect} />
    </section>
  );
}
