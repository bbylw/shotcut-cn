import { useState, type KeyboardEvent } from "react";
import { Apple, Download, KeyRound, MonitorSmartphone, ShieldCheck, Terminal } from "lucide-react";
import { PLATFORMS, SITE, releaseFile, type PlatformId } from "../data/site";
import { ArrowUpRightIcon, WindowsIcon } from "./icons";

function detectPlatform(): PlatformId {
  if (typeof navigator === "undefined") return "windows";

  const nav = navigator as Navigator & { userAgentData?: { platform?: string } };
  const source =
    `${nav.userAgentData?.platform ?? ""} ${nav.platform ?? ""} ${nav.userAgent ?? ""}`.toLowerCase();

  if (/mac|iphone|ipad|ipod/.test(source)) return "macos";
  if (/linux|x11/.test(source) && !/android/.test(source)) return "linux";
  return "windows";
}

function PlatformIcon({ id, size = 19 }: { id: PlatformId; size?: number }) {
  if (id === "windows") return <WindowsIcon size={size} />;
  if (id === "macos") return <Apple size={size} strokeWidth={1.9} aria-hidden="true" />;
  return <Terminal size={size} strokeWidth={2} aria-hidden="true" />;
}

export function DownloadSection() {
  const [platformId, setPlatformId] = useState<PlatformId>(detectPlatform);
  const platform = PLATFORMS.find((item) => item.id === platformId) ?? PLATFORMS[0];

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % PLATFORMS.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + PLATFORMS.length) % PLATFORMS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = PLATFORMS.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const next = PLATFORMS[nextIndex];
    setPlatformId(next.id);
    document.getElementById(`dl-tab-${next.id}`)?.focus();
  };

  return (
    <section className="section download" id="download" aria-labelledby="download-title">
      <div className="download-pattern" aria-hidden="true" />

      <div className="container download-grid">
        <div className="download-copy" data-reveal>
          <p className="chapter chapter--ink">
            <span className="chapter-no">04</span>
            下载
          </p>
          <h2 id="download-title" className="section-title">
            下一支片子，
            <br />
            从这里开剪。
          </h2>
          <p className="download-lead">
            免费下载，无水印，无时长限制。选好你的系统，几分钟后就能开始。
          </p>

          <div className="download-release">
            <span className="release-badge">
              当前版本 <strong>v{SITE.version}</strong>
            </span>
            <span>2026 年 11 月 16 日发布</span>
            <a href={SITE.releaseNotes} target="_blank" rel="noreferrer">
              更新说明 <span aria-hidden="true">↗</span>
            </a>
          </div>

          <ul className="download-points">
            <li>
              <ShieldCheck size={19} strokeWidth={2} aria-hidden="true" />
              安装包来自 Shotcut 官方 GitHub 发布页
            </li>
            <li>
              <MonitorSmartphone size={19} strokeWidth={2} aria-hidden="true" />
              Windows、macOS、Linux 全平台
            </li>
            <li>
              <KeyRound size={19} strokeWidth={2} aria-hidden="true" />
              提供 MD5 与 SHA-256 校验文件
            </li>
          </ul>
        </div>

        <div className="download-panel" data-reveal>
          <div className="dl-tabs" role="tablist" aria-label="选择操作系统">
            {PLATFORMS.map((item, index) => {
              const selected = item.id === platformId;
              return (
                <button
                  key={item.id}
                  id={`dl-tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`dl-panel-${item.id}`}
                  tabIndex={selected ? 0 : -1}
                  className={`dl-tab${selected ? " is-active" : ""}`}
                  onClick={() => setPlatformId(item.id)}
                  onKeyDown={(event) => onTabKeyDown(event, index)}
                >
                  <PlatformIcon id={item.id} />
                  {item.label}
                </button>
              );
            })}
          </div>

          <div
            key={platform.id}
            id={`dl-panel-${platform.id}`}
            role="tabpanel"
            aria-labelledby={`dl-tab-${platform.id}`}
            className="dl-body"
            tabIndex={0}
          >
            <p className="dl-req">
              <span className="dl-req-dot" aria-hidden="true" />
              {platform.requirement}
            </p>

            <a
              className="btn btn-lime btn-lg dl-primary"
              href={platform.primary.href}
              target="_blank"
              rel="noreferrer"
            >
              <span className="dl-primary-icon" aria-hidden="true">
                <Download size={22} strokeWidth={2.3} />
              </span>
              <span className="dl-primary-text">
                <strong>{platform.primary.label}</strong>
                <small>{platform.primary.meta}</small>
              </span>
              <ArrowUpRightIcon size={20} />
            </a>

            <ul className="dl-others">
              {platform.others.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel={link.external ? "noreferrer" : undefined}
                  >
                    <span className="dl-other-label">
                      {link.label}
                      <ArrowUpRightIcon size={14} />
                    </span>
                    <span className="dl-other-meta">{link.meta}</span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="dl-foot">
              <span>校验下载：</span>
              <a href={releaseFile("sha256sums.txt")} target="_blank" rel="noreferrer">
                SHA-256
              </a>
              <a href={releaseFile("md5sums.txt")} target="_blank" rel="noreferrer">
                MD5
              </a>
              <a href={`${SITE.repo}/releases`} target="_blank" rel="noreferrer">
                全部版本与源码
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
