import { useEffect, useState, type CSSProperties } from "react";
import { Pause, Play } from "lucide-react";

interface ClipBlock {
  name: string;
  short?: string;
  start: number;
  span: number;
  tone: "teal" | "lime" | "blue" | "green" | "coral" | "slate" | "amber";
}

const TRACKS: { id: string; kind: "video" | "audio"; clips: ClipBlock[] }[] = [
  {
    id: "V2",
    kind: "video",
    clips: [
      { name: "片头", start: 7, span: 20, tone: "lime" },
      { name: "转场", short: "转", start: 37, span: 9, tone: "coral" },
    ],
  },
  {
    id: "V1",
    kind: "video",
    clips: [
      { name: "城市漫游_A001", short: "城市漫游", start: 0, span: 36, tone: "teal" },
      { name: "采访_B012", short: "采访", start: 36, span: 33, tone: "blue" },
      { name: "空镜_C007", short: "空镜", start: 69, span: 31, tone: "teal" },
    ],
  },
  {
    id: "A1",
    kind: "audio",
    clips: [{ name: "氛围音乐.wav", start: 4, span: 88, tone: "green" }],
  },
  {
    id: "A2",
    kind: "audio",
    clips: [
      { name: "采访收音.wav", short: "收音", start: 0, span: 32, tone: "slate" },
      { name: "采访收音.wav", short: "收音", start: 36, span: 36, tone: "slate" },
    ],
  },
];

const RULER_TICKS = [0, 5, 10, 15, 20, 25, 30];

function formatTimecode(position: number) {
  const fps = 25;
  const totalFrames = Math.round((position / 100) * 30 * fps);
  const frames = totalFrames % fps;
  const totalSeconds = Math.floor(totalFrames / fps);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `00:${pad(minutes)}:${pad(seconds)}:${pad(frames)}`;
}

interface ScrubTimelineProps {
  variant?: "compact" | "full";
}

/**
 * A small, honest "editing desk" demo: scrub or play to move the playhead.
 * It is labelled as an illustration in the UI, not a live Shotcut preview.
 */
export function ScrubTimeline({ variant = "compact" }: ScrubTimelineProps) {
  const [position, setPosition] = useState(28);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;

    let frame = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const delta = Math.min(0.1, (now - last) / 1000);
      last = now;
      setPosition((previous) => {
        const next = previous + (delta * 100) / 30;
        return next >= 100 ? 0 : next;
      });
      frame = window.requestAnimationFrame(tick);
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [playing]);

  const isFull = variant === "full";
  const tracks = isFull ? TRACKS : TRACKS.slice(0, 3);
  const timecode = formatTimecode(position);

  return (
    <div className={`scrub scrub--${variant}`}>
      <div className="scrub-top">
        <button
          type="button"
          className="scrub-play"
          onClick={() => setPlaying((value) => !value)}
          aria-label={playing ? "暂停时间线演示" : "播放时间线演示"}
          aria-pressed={playing}
        >
          {playing ? (
            <Pause size={15} fill="currentColor" strokeWidth={0} aria-hidden="true" />
          ) : (
            <Play size={15} fill="currentColor" strokeWidth={0} aria-hidden="true" />
          )}
          <span>{playing ? "暂停" : "播放"}</span>
        </button>
        <span className="scrub-name">
          城市漫游<span>.mlt</span>
        </span>
        <span className="scrub-tc" aria-label={`当前时间码 ${timecode}`}>
          {timecode}
        </span>
      </div>

      <div className="scrub-body">
        <div className="scrub-labels" aria-hidden="true">
          {tracks.map((track) => (
            <span key={track.id} className={`scrub-label scrub-label--${track.kind}`}>
              {track.id}
            </span>
          ))}
        </div>

        <div className="scrub-lanes">
          <div className="scrub-ruler" aria-hidden="true">
            {RULER_TICKS.map((tick) => (
              <span key={tick}>{String(tick).padStart(2, "0")}s</span>
            ))}
          </div>

          {tracks.map((track) => (
            <div key={track.id} className={`scrub-track scrub-track--${track.kind}`}>
              {track.clips.map((clip) => (
                <span
                  key={`${track.id}-${clip.start}`}
                  className={`scrub-clip scrub-clip--${clip.tone}${clip.short ? " scrub-clip--short" : ""}`}
                  style={{ left: `${clip.start}%`, width: `${clip.span}%` }}
                >
                  <span className="scrub-clip-grip" aria-hidden="true" />
                  <span className="scrub-clip-name">
                    <span className="scrub-clip-full">{clip.name}</span>
                    {clip.short && <span className="scrub-clip-short">{clip.short}</span>}
                  </span>
                </span>
              ))}
            </div>
          ))}

          <div
            className="scrub-playhead"
            style={{ left: `${position}%` } as CSSProperties}
            aria-hidden="true"
          >
            <span className="scrub-playhead-knob" />
            <span className="scrub-playhead-line" />
          </div>

          <input
            className="scrub-range"
            type="range"
            min={0}
            max={100}
            step={0.05}
            value={position}
            onChange={(event) => {
              setPlaying(false);
              setPosition(Number(event.target.value));
            }}
            aria-label="拖动播放头预览时间线"
            aria-valuetext={`时间码 ${timecode}`}
          />
        </div>
      </div>
    </div>
  );
}
