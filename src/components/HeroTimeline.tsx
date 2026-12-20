import { Download } from "lucide-react";
import type { StepId } from "../data/site";

type ClipId = StepId | "download";

interface Clip {
  id: ClipId;
  no: string;
  label: string;
  span: number;
  tc: string;
}

const CLIPS: Clip[] = [
  { id: "edit", no: "01", label: "剪辑", span: 22, tc: "00:06:12" },
  { id: "grade", no: "02", label: "调色", span: 19, tc: "00:14:03" },
  { id: "mix", no: "03", label: "混音", span: 17, tc: "00:19:21" },
  { id: "export", no: "04", label: "导出", span: 18, tc: "00:24:08" },
  { id: "download", no: "05", label: "下载", span: 24, tc: "00:30:00" },
];

const TOTAL_SPAN = CLIPS.reduce((sum, clip) => sum + clip.span, 0);

function playheadPercent(active: ClipId | null) {
  if (!active) return 0;
  let cursor = 0;
  for (const clip of CLIPS) {
    if (clip.id === active) return ((cursor + clip.span * 0.45) / TOTAL_SPAN) * 100;
    cursor += clip.span;
  }
  return 0;
}

interface HeroTimelineProps {
  active: ClipId | null;
  onSelect: (id: ClipId) => void;
}

export function HeroTimeline({ active, onSelect }: HeroTimelineProps) {
  const activeClip = CLIPS.find((clip) => clip.id === active);
  const timecode = activeClip?.tc ?? "00:00:00";

  return (
    <section className="hero-timeline" aria-label="时间线章节导航">
      <div className="container">
        <div className="ht-head">
          <p className="ht-hint">
            <span className="ht-rec" aria-hidden="true" />
            时间线导览
            <span className="ht-hint-extra">点击片段，直接跳到对应章节</span>
          </p>
          <p className="ht-time" aria-live="polite">
            <span>TC</span> {timecode}
          </p>
        </div>

        <div className="ht-ruler" aria-hidden="true">
          {["00:00", "00:06", "00:12", "00:18", "00:24", "00:30"].map((tick) => (
            <span key={tick}>{tick}</span>
          ))}
        </div>

        <div className="ht-track">
          <div className="ht-track-id" aria-hidden="true">
            <span>V1</span>
            <small>章节</small>
          </div>
          <div className="ht-lanes">
            <div className="ht-clips">
              {CLIPS.map((clip) => {
                const isActive = clip.id === active;
                return (
                  <button
                    key={clip.id}
                    type="button"
                    className={`ht-clip ht-clip--${clip.id}${isActive ? " is-active" : ""}`}
                    style={{ gridColumn: `span ${clip.span}` }}
                    aria-current={isActive ? "true" : undefined}
                    onClick={() => onSelect(clip.id)}
                  >
                    <span className="ht-clip-no">{clip.no}</span>
                    <span className="ht-clip-label">{clip.label}</span>
                    {clip.id === "download" && (
                      <Download
                        className="ht-clip-icon"
                        size={16}
                        strokeWidth={2.4}
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
            <div className="ht-tick-track" aria-hidden="true" />
            <div
              className={`ht-playhead${active ? " is-placed" : ""}`}
              style={{ left: `${playheadPercent(active)}%` }}
              aria-hidden="true"
            >
              <span className="ht-playhead-head" />
              <span className="ht-playhead-line" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
