import type { CSSProperties } from "react";
import { SITE } from "../data/site";
import { ArrowUpRightIcon } from "./icons";
import { ScrubTimeline } from "./ScrubTimeline";

const FILTER_TAGS = ["三向色轮", "3D LUT", "色度键", "遮罩", "运动跟踪", "故障", "老胶片", "锐化"];

const EQ_BARS = [
  34, 62, 45, 82, 56, 94, 70, 40, 76, 50, 88, 64, 44, 72, 96, 58, 80, 48, 68, 38, 55, 84, 60, 42,
];

const eqStyle = (height: number, index: number) =>
  ({ "--bar": `${height}%`, "--delay": `${(index % 7) * -0.17}s` }) as CSSProperties;

export function Features() {
  return (
    <section
      className="section section--paper features"
      id="features"
      aria-labelledby="features-title"
    >
      <div className="container">
        <header className="section-head" data-reveal>
          <div className="section-head-main">
            <p className="chapter">
              <span className="chapter-no">01</span>
              剪辑台
            </p>
            <h2 id="features-title" className="section-title">
              专业剪辑，
              <br />
              不该有门槛。
            </h2>
          </div>
          <div className="section-head-side">
            <p>
              从第一刀到最终输出，Shotcut
              把专业剪辑需要的工具放进同一个窗口。没有订阅，没有水印，也没有藏起来的高级功能。
            </p>
            <a className="text-link" href={SITE.features} target="_blank" rel="noreferrer">
              查看完整功能列表
              <ArrowUpRightIcon />
            </a>
          </div>
        </header>

        <div className="bento">
          <article className="bento-card b-timeline" data-reveal>
            <div className="card-copy">
              <p className="card-kicker">原生时间线</p>
              <h3 className="card-title">拖进来，就能剪。</h3>
              <p className="card-text">
                多轨时间线自带缩略图与波形，支持波纹删除、三点编辑、素材分组和代理编辑。素材留在原来的位置，项目随时可以带走。
              </p>
            </div>
            <div className="b-timeline-demo">
              <ScrubTimeline variant="compact" />
              <p className="demo-hint">按「播放」，或者直接拖动播放头。</p>
            </div>
          </article>

          <article className="bento-card b-format" data-reveal>
            <div className="card-copy">
              <p className="card-kicker">分辨率与色彩</p>
              <h3 className="card-title">从 4K 到 8K，细节不掉队。</h3>
              <p className="card-text">
                HDR10、HLG、10-bit 端到端与线性色彩处理。你的素材是什么样，成片就保持什么样。
              </p>
            </div>
            <div className="format-graphic" aria-hidden="true">
              <span>4K</span>
              <i>→</i>
              <span>8K</span>
            </div>
            <ul className="card-pills" aria-label="支持的色彩与分辨率规格">
              <li>HDR10</li>
              <li>HLG</li>
              <li>10-bit</li>
              <li>OpenGL GPU</li>
            </ul>
          </article>

          <article className="bento-card b-filters" data-reveal>
            <div className="b-filters-head">
              <div className="card-copy">
                <p className="card-kicker">视频滤镜</p>
                <h3 className="card-title">
                  上百种滤镜，
                  <br />
                  只取你要的
                  <br />
                  那一味。
                </h3>
              </div>
              <div className="filter-wheel" aria-hidden="true">
                <span />
              </div>
            </div>
            <p className="card-text">
              从三向色轮、3D LUT、遮罩、抠像，到稳定、变速、故障与老胶片。每个参数都能打关键帧。
            </p>
            <ul className="filter-tags" aria-label="示例滤镜">
              {FILTER_TAGS.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </article>

          <article className="bento-card b-audio" data-reveal>
            <div className="card-copy">
              <p className="card-kicker">音频</p>
              <h3 className="card-title">
                声音，
                <br />
                和画面一样重要。
              </h3>
              <p className="card-text">
                多轨混音、响度表、降噪、压缩、均衡与自动闪避，全都长在时间线上。
              </p>
            </div>
            <div className="eq" aria-hidden="true">
              {EQ_BARS.map((height, index) => (
                <span key={index} style={eqStyle(height, index)} />
              ))}
            </div>
            <div className="eq-meter" aria-hidden="true">
              <span>-6 dB</span>
              <span>-12</span>
              <span>-18</span>
            </div>
          </article>

          <article className="bento-card b-caption" data-reveal>
            <div className="card-copy">
              <p className="card-kicker">字幕与素材</p>
              <h3 className="card-title">
                字幕、动画、素材，
                <br />
                一站就位。
              </h3>
              <p className="card-text">
                原生编辑 SRT、VTT、ASS 与 SSA 字幕，内置文字、转场、音效与图形素材，还能制作 Lottie
                与 Rive 动画。
              </p>
            </div>
            <div className="caption-demo" aria-hidden="true">
              <div className="caption-back" />
              <div className="caption-frame">
                <p>把这一刻，留在画面里。</p>
                <span className="caption-tc">00:00:12:08</span>
                <span className="caption-bar" />
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
