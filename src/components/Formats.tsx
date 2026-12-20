import type { CSSProperties } from "react";
import { MARQUEE_ROWS, SITE, SPEC_ROWS } from "../data/site";
import { ArrowUpRightIcon } from "./icons";

const delayStyle = (order: number) => ({ "--reveal-delay": `${order * 55}ms` }) as CSSProperties;

export function Formats() {
  return (
    <section
      className="section section--paper formats"
      id="formats"
      aria-labelledby="formats-title"
    >
      <div className="container">
        <header className="section-head" data-reveal>
          <div className="section-head-main">
            <p className="chapter">
              <span className="chapter-no">03</span>
              格式与规格
            </p>
            <h2 id="formats-title" className="section-title">
              镜头语言，
              <br />
              不该被格式打断。
            </h2>
          </div>
          <div className="section-head-side">
            <p>
              不用先转码，也不用为了一个格式换软件。从相机原片到网页成片，Shotcut 直接读懂你的素材。
            </p>
            <a className="text-link" href={SITE.features} target="_blank" rel="noreferrer">
              了解 FFmpeg 与 MLT 引擎
              <ArrowUpRightIcon />
            </a>
          </div>
        </header>
      </div>

      <div className="marquee-wrap" data-reveal>
        <p className="sr-only">
          支持的主流格式与规格包括：MP4、MOV、MKV、WebM、ProRes、DNxHD、AV1、HEVC、H.264、VP9、HDR10、HLG、10-bit、4K、8K、360°、SRT、VTT、ASS、Lottie
          与 Rive。
        </p>
        {MARQUEE_ROWS.map((row) => (
          <div className={`marquee marquee--${row.variant}`} key={row.variant} aria-hidden="true">
            <div className={`marquee-track marquee-track--${row.direction}`}>
              {[0, 1].map((copy) => (
                <div className="marquee-group" key={copy}>
                  {row.items.map((item) => (
                    <span className="marquee-item" key={`${copy}-${item}`}>
                      {item}
                      <i />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="container">
        <div className="spec-table">
          {SPEC_ROWS.map((row, index) => (
            <div className="spec-row" key={row.label} data-reveal style={delayStyle(index)}>
              <span className="spec-label">{row.label}</span>
              <strong className="spec-value">{row.value}</strong>
              <p className="spec-detail">{row.detail}</p>
            </div>
          ))}
        </div>

        <div className="formats-foot" data-reveal>
          <p>
            还有代理编辑、预览缩放、时间线标记与区间、播放列表批量导出、屏幕录制、音视频同步对齐……
          </p>
          <a className="btn btn-ink" href={SITE.features} target="_blank" rel="noreferrer">
            查看全部功能
            <ArrowUpRightIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
