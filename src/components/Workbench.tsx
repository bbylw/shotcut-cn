import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { Check, ChevronLeft, ChevronRight, RotateCcw, Scissors, Upload } from "lucide-react";
import { WORKFLOW_STEPS, type StepId } from "../data/site";
import { asset } from "../lib/asset";
import { ScrubTimeline } from "./ScrubTimeline";

const WINDOW_TITLES: Record<StepId, string> = {
  edit: "时间线 · 城市漫游.mlt",
  grade: "调色 · 城市漫游.mlt",
  mix: "混音器 · 城市漫游.mlt",
  export: "导出 · 城市漫游.mlt",
};

/* ------------------------------- 剪辑 ------------------------------- */

const EDIT_TOOLS = ["分割", "波纹删除", "插入", "覆盖", "三点编辑"] as const;

function EditDemo() {
  const [tool, setTool] = useState<(typeof EDIT_TOOLS)[number]>(EDIT_TOOLS[0]);

  return (
    <div className="edit-demo">
      <div className="edit-tools" role="toolbar" aria-label="剪辑工具">
        {EDIT_TOOLS.map((label) => {
          const active = tool === label;
          return (
            <button
              key={label}
              type="button"
              className={`edit-tool${active ? " is-on" : ""}`}
              aria-pressed={active}
              onClick={() => setTool(label)}
            >
              {label === "分割" && <Scissors size={13} strokeWidth={2.4} aria-hidden="true" />}
              {label}
            </button>
          );
        })}
        <span className="edit-tool-note">25 fps · 4 条轨道</span>
      </div>
      <ScrubTimeline variant="full" />
    </div>
  );
}

/* ------------------------------- 调色 ------------------------------- */

const GRADE_WHEELS = [
  { label: "阴影", x: "66%", y: "40%", hue: "teal" },
  { label: "中间调", x: "48%", y: "52%", hue: "lime" },
  { label: "高光", x: "38%", y: "60%", hue: "coral" },
];

function GradeDemo() {
  const [split, setSplit] = useState(52);

  return (
    <div className="grade-demo">
      <div className="grade-stage">
        <img
          className="grade-before"
          src={asset("images/grade-frame.webp")}
          width={766}
          height={416}
          alt="调色前的画面：摩托车赛道镜头"
          loading="lazy"
          decoding="async"
        />
        <div
          className="grade-after"
          style={{ clipPath: `inset(0 0 0 ${split}%)` }}
          aria-hidden="true"
        >
          <img
            src={asset("images/grade-frame.webp")}
            width={766}
            height={416}
            alt=""
            loading="lazy"
            decoding="async"
          />
        </div>

        <span className="grade-tag grade-tag--before">原始素材</span>
        <span className="grade-tag grade-tag--after">调色后</span>

        <div className="grade-divider" style={{ left: `${split}%` }} aria-hidden="true">
          <span>
            <ChevronLeft size={13} strokeWidth={2.6} />
            <ChevronRight size={13} strokeWidth={2.6} />
          </span>
        </div>

        <input
          className="grade-range"
          type="range"
          min={0}
          max={100}
          step={0.1}
          value={split}
          onChange={(event) => setSplit(Number(event.target.value))}
          aria-label="左右拖动，对比调色前后"
          aria-valuetext={`左侧显示 ${Math.round(100 - split)}% 的原始画面，右侧显示 ${Math.round(split)}% 的调色后画面`}
        />
      </div>

      <div className="grade-rack" aria-hidden="true">
        {GRADE_WHEELS.map((wheel) => (
          <div className="wheel" key={wheel.label}>
            <span
              className={`wheel-disc wheel-disc--${wheel.hue}`}
              style={{ "--wx": wheel.x, "--wy": wheel.y } as CSSProperties}
            >
              <i />
            </span>
            <small>{wheel.label}</small>
          </div>
        ))}
        <div className="grade-lut">
          <span className="grade-lut-head">
            <small>3D LUT</small>
            <strong>胶片暖调 · 35%</strong>
          </span>
          <span className="grade-lut-track">
            <i />
          </span>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------- 混音 ------------------------------- */

interface MixerChannel {
  id: string;
  name: string;
  level: number;
  fader: number;
  db: string;
  duckLevel?: number;
  duckFader?: number;
  duckDb?: string;
}

const MIX_CHANNELS: MixerChannel[] = [
  { id: "dialog", name: "对白", level: 78, fader: 74, db: "-3.2 dB" },
  {
    id: "music",
    name: "音乐",
    level: 60,
    fader: 64,
    db: "-6.4 dB",
    duckLevel: 34,
    duckFader: 28,
    duckDb: "-13.5 dB",
  },
  { id: "ambience", name: "环境", level: 44, fader: 46, db: "-10.5 dB" },
  { id: "sfx", name: "音效", level: 54, fader: 56, db: "-8.2 dB" },
];

function MixDemo() {
  const [ducking, setDucking] = useState(false);

  return (
    <div className="mix-demo">
      <div className="mix-console">
        <div className="mix-strips">
          {MIX_CHANNELS.map((channel) => {
            const isDucked = ducking && channel.duckLevel !== undefined;
            const level = isDucked ? channel.duckLevel! : channel.level;
            const fader = isDucked ? channel.duckFader! : channel.fader;
            const db = isDucked ? channel.duckDb! : channel.db;

            return (
              <div className={`mix-strip${isDucked ? " is-ducked" : ""}`} key={channel.id}>
                <span className="mix-ch">{channel.name}</span>
                <div className="mix-strip-body">
                  <div className="mix-meter" aria-hidden="true">
                    <span style={{ height: `${level}%` }} />
                  </div>
                  <div className="mix-fader" aria-hidden="true">
                    <span className="mix-fader-rail" />
                    <span className="mix-fader-knob" style={{ bottom: `${fader}%` }} />
                  </div>
                </div>
                <span className="mix-db">{db}</span>
                {channel.duckLevel !== undefined ? (
                  <span className={`mix-duck-tag${isDucked ? " is-on" : ""}`}>
                    {isDucked ? "闪避中" : "可闪避"}
                  </span>
                ) : (
                  <span className="mix-duck-tag mix-duck-tag--empty" aria-hidden="true">
                    占位
                  </span>
                )}
              </div>
            );
          })}
        </div>

        <div className="mix-master" aria-hidden="true">
          <span className="mix-ch">总线</span>
          <div className="mix-master-meters">
            <div className="mix-meter mix-meter--wide">
              <span style={{ height: ducking ? "70%" : "78%" }} />
            </div>
            <div className="mix-meter mix-meter--wide">
              <span style={{ height: ducking ? "68%" : "76%" }} />
            </div>
          </div>
          <div className="mix-scale">
            <span>0</span>
            <span>-6</span>
            <span>-12</span>
            <span>-24</span>
            <span>-48</span>
          </div>
          <span className="mix-db">-1.4 dB</span>
        </div>
      </div>

      <div className="mix-foot">
        <button
          type="button"
          className={`duck-toggle${ducking ? " is-on" : ""}`}
          role="switch"
          aria-checked={ducking}
          onClick={() => setDucking((value) => !value)}
        >
          <span className="duck-track" aria-hidden="true">
            <i />
          </span>
          自动闪避
        </button>
        <p className="mix-status" aria-live="polite">
          {ducking
            ? "对白响起，音乐自动压低了约 7 dB。"
            : "打开自动闪避，看看对白出现时音乐怎么让位。"}
        </p>
      </div>
    </div>
  );
}

/* ------------------------------- 导出 ------------------------------- */

interface ExportPreset {
  id: string;
  name: string;
  format: string;
  codec: string;
  detail: string;
  file: string;
  tone: "teal" | "lime" | "blue" | "coral";
}

const EXPORT_PRESETS: ExportPreset[] = [
  {
    id: "h264",
    name: "H.264",
    format: "MP4",
    codec: "H.264 · 8-bit · 硬件编码",
    detail: "1080p · 25 fps · 高画质",
    file: "城市漫游_成片.mp4",
    tone: "teal",
  },
  {
    id: "hevc",
    name: "HEVC 10-bit",
    format: "MP4",
    codec: "HEVC · Main 10 · HDR10",
    detail: "2160p · 25 fps · 高压缩",
    file: "城市漫游_HDR.mp4",
    tone: "lime",
  },
  {
    id: "prores",
    name: "ProRes 422",
    format: "MOV",
    codec: "Apple ProRes 422 · 10-bit",
    detail: "1080p · 25 fps · 后期中间片",
    file: "城市漫游_母版.mov",
    tone: "blue",
  },
  {
    id: "webm",
    name: "VP9",
    format: "WebM",
    codec: "VP9 · Opus",
    detail: "1080p · 25 fps · 网页发布",
    file: "城市漫游_网页.webm",
    tone: "coral",
  },
];

function ExportDemo() {
  const [presetId, setPresetId] = useState(EXPORT_PRESETS[0].id);
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"idle" | "running" | "done">("idle");
  const timerRef = useRef<number | null>(null);

  const preset = EXPORT_PRESETS.find((item) => item.id === presetId) ?? EXPORT_PRESETS[0];
  const running = phase === "running";

  useEffect(
    () => () => {
      if (timerRef.current) window.clearInterval(timerRef.current);
    },
    [],
  );

  const startExport = () => {
    if (running) return;
    if (timerRef.current) window.clearInterval(timerRef.current);

    let current = 0;
    setProgress(0);
    setPhase("running");

    timerRef.current = window.setInterval(() => {
      current = Math.min(100, current + 1.2 + Math.random() * 2.1);
      setProgress(current);
      if (current >= 100) {
        if (timerRef.current) window.clearInterval(timerRef.current);
        timerRef.current = null;
        setPhase("done");
      }
    }, 70);
  };

  const choosePreset = (id: string) => {
    if (running) return;
    setPresetId(id);
    setProgress(0);
    setPhase("idle");
  };

  const status =
    phase === "done"
      ? "导出完成"
      : phase === "idle"
        ? "等待开始"
        : progress < 24
          ? "分析素材"
          : progress < 72
            ? "渲染画面"
            : "写入文件与音频";

  return (
    <div className="export-demo">
      <div className="export-presets" role="radiogroup" aria-label="导出预设">
        {EXPORT_PRESETS.map((item, index) => {
          const selected = item.id === preset.id;
          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={selected}
              tabIndex={selected ? 0 : -1}
              className={`export-preset${selected ? " is-selected" : ""}`}
              onClick={() => choosePreset(item.id)}
              onKeyDown={(event) => {
                if (running) return;
                let nextIndex: number;
                if (event.key === "ArrowDown" || event.key === "ArrowRight") {
                  nextIndex = (index + 1) % EXPORT_PRESETS.length;
                } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
                  nextIndex = (index - 1 + EXPORT_PRESETS.length) % EXPORT_PRESETS.length;
                } else if (event.key === "Home") {
                  nextIndex = 0;
                } else if (event.key === "End") {
                  nextIndex = EXPORT_PRESETS.length - 1;
                } else {
                  return;
                }
                event.preventDefault();
                const next = EXPORT_PRESETS[nextIndex];
                choosePreset(next.id);
                document.getElementById(`preset-${next.id}`)?.focus();
              }}
              id={`preset-${item.id}`}
            >
              <span className={`export-dot export-dot--${item.tone}`} aria-hidden="true" />
              <span className="export-preset-body">
                <strong>
                  {item.name} <em>· {item.format}</em>
                </strong>
                <small>{item.detail}</small>
              </span>
              <span className="export-radio" aria-hidden="true">
                {selected && <Check size={13} strokeWidth={3} />}
              </span>
            </button>
          );
        })}
      </div>

      <div className="export-side">
        <div className="export-card">
          <div className="export-row">
            <span>输出文件</span>
            <strong>{preset.file}</strong>
          </div>
          <div className="export-row">
            <span>编码设置</span>
            <strong>{preset.codec}</strong>
          </div>
          <div className="export-progress" aria-busy={running}>
            <div className="export-progress-head">
              <span className={phase === "done" ? "is-done" : undefined} aria-live="polite">
                {phase === "done" && <Check size={14} strokeWidth={2.8} aria-hidden="true" />}
                {status}
              </span>
              <span className="export-percent" aria-hidden="true">
                {Math.round(progress)}%
              </span>
            </div>
            <div
              className="export-bar"
              role="progressbar"
              aria-label="导出进度（示意）"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress)}
            >
              <span style={{ width: `${progress}%` }} />
            </div>
          </div>
        </div>

        <button
          type="button"
          className="btn btn-lime export-start"
          onClick={startExport}
          aria-disabled={running}
        >
          {phase === "done" ? (
            <RotateCcw size={17} strokeWidth={2.3} aria-hidden="true" />
          ) : (
            <Upload size={17} strokeWidth={2.3} aria-hidden="true" />
          )}
          {running ? "正在渲染…" : phase === "done" ? "再导一次（示意）" : "试跑一次导出（示意）"}
        </button>
        <p className="export-note">这里只是界面示意，进度条不会真的生成文件。</p>
      </div>
    </div>
  );
}

/* ------------------------------ 工作台 ------------------------------ */

interface WorkbenchProps {
  step: StepId;
  onStepChange: (step: StepId) => void;
}

export function Workbench({ step, onStepChange }: WorkbenchProps) {
  const active = WORKFLOW_STEPS.find((item) => item.id === step) ?? WORKFLOW_STEPS[0];
  const [verticalTabs, setVerticalTabs] = useState(
    () => typeof window === "undefined" || window.matchMedia("(min-width: 901px)").matches,
  );

  useEffect(() => {
    const query = window.matchMedia("(min-width: 901px)");
    const onChange = () => setVerticalTabs(query.matches);
    onChange();
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;

    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (index + 1) % WORKFLOW_STEPS.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (index - 1 + WORKFLOW_STEPS.length) % WORKFLOW_STEPS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = WORKFLOW_STEPS.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const next = WORKFLOW_STEPS[nextIndex];
    onStepChange(next.id);
    document.getElementById(`wb-tab-${next.id}`)?.focus();
  };

  return (
    <section
      className="section section--ink workbench"
      id="workbench"
      aria-labelledby="workbench-title"
    >
      <div className="container">
        <header className="section-head section-head--dark" data-reveal>
          <div className="section-head-main">
            <p className="chapter chapter--dark">
              <span className="chapter-no">02</span>
              工作台
            </p>
            <h2 id="workbench-title" className="section-title">
              从第一刀，
              <br />
              到最后一帧。
            </h2>
          </div>
          <div className="section-head-side">
            <p>
              剪辑、调色、混音、导出，四个空间装在同一个窗口里。不用在软件之间来回导文件，思路也不会被打断。
            </p>
            <p className="workbench-tip">切换步骤，每个演示都可以亲手试一下。</p>
          </div>
        </header>

        <div className="workbench-layout">
          <div
            className="wb-tabs"
            role="tablist"
            aria-label="Shotcut 工作步骤"
            aria-orientation={verticalTabs ? "vertical" : "horizontal"}
          >
            {WORKFLOW_STEPS.map((item, index) => {
              const selected = item.id === step;
              return (
                <button
                  key={item.id}
                  id={`wb-tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`wb-panel-${item.id}`}
                  tabIndex={selected ? 0 : -1}
                  className={`wb-tab${selected ? " is-active" : ""}`}
                  onClick={() => onStepChange(item.id)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                >
                  <span className="wb-tab-no">{item.index}</span>
                  <span className="wb-tab-main">
                    <span className="wb-tab-label">{item.label}</span>
                    <span className="wb-tab-summary">{item.summary}</span>
                    <span className="wb-tab-points" hidden={!selected}>
                      {item.points.map((point) => (
                        <span key={point} className="wb-tab-point">
                          <Check size={13} strokeWidth={2.8} aria-hidden="true" />
                          {point}
                        </span>
                      ))}
                    </span>
                  </span>
                  <span className="wb-tab-mark" aria-hidden="true" />
                </button>
              );
            })}
          </div>

          <div className="wb-stage" data-reveal>
            <div className="wb-window">
              <div className="wb-window-bar">
                <span className="monitor-dots" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="wb-window-title">
                  {WINDOW_TITLES[step].replace(".mlt", "")}
                  <span className="wb-window-ext">.mlt</span>
                </span>
                <span className="wb-demo-tag">界面示意</span>
              </div>

              <div
                key={step}
                id={`wb-panel-${step}`}
                role="tabpanel"
                aria-labelledby={`wb-tab-${step}`}
                tabIndex={0}
                className="wb-panel"
              >
                {step === "edit" && <EditDemo />}
                {step === "grade" && <GradeDemo />}
                {step === "mix" && <MixDemo />}
                {step === "export" && <ExportDemo />}
              </div>
            </div>

            <div className="wb-stage-caption">
              <span className="wb-caption-index">{active.index}</span>
              <p aria-live="polite">{active.description}</p>
              <span className="wb-caption-tc">{active.timecode}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="workbench-watermark" aria-hidden="true">
        timeline
      </div>
    </section>
  );
}
