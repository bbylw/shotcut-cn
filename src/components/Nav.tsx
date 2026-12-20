import { useEffect, useState } from "react";
import { Download, Menu, Star, X } from "lucide-react";
import { SITE } from "../data/site";
import { useActiveSection, useScrollProgress } from "../lib/hooks";
import { GitHubIcon } from "./icons";
import { LogoMark, Wordmark } from "./Logo";

const NAV_LINKS = [
  { href: "#features", label: "功能", id: "features" },
  { href: "#workbench", label: "工作台", id: "workbench" },
  { href: "#formats", label: "格式", id: "formats" },
  { href: "#download", label: "下载", id: "download" },
  { href: "#faq", label: "问答", id: "faq" },
];

const SECTION_IDS = NAV_LINKS.map((link) => link.id);

export function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS);
  const progress = useScrollProgress();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 920) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        跳到主要内容
      </a>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="container nav-inner">
          <a className="brand" href="#top" aria-label="Shotcut 中文站，回到页面顶部">
            <LogoMark size={34} />
            <Wordmark className="brand-word" />
          </a>

          <nav className="desktop-nav" aria-label="主要导航">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={activeSection === link.id ? "is-active" : undefined}
                aria-current={activeSection === link.id ? "true" : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <a
              className="nav-gh"
              href={SITE.repo}
              target="_blank"
              rel="noreferrer"
              aria-label={`在 GitHub 查看 Shotcut 源码，${SITE.stars} 星标`}
            >
              <GitHubIcon size={17} />
              <span className="nav-gh-count">
                <Star size={12} strokeWidth={2.2} aria-hidden="true" />
                {SITE.stars}
              </span>
            </a>
            <a className="btn btn-lime btn-sm nav-cta" href="#download">
              <Download size={16} strokeWidth={2.2} aria-hidden="true" />
              下载
            </a>
            <button
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "关闭菜单" : "打开菜单"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
        <div className="scroll-progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`mobile-menu${menuOpen ? " is-open" : ""}`}
        hidden={!menuOpen}
      >
        <nav className="mobile-nav" aria-label="移动端导航">
          {NAV_LINKS.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              className={activeSection === link.id ? "is-active" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              <span className="mobile-nav-index">{String(index + 1).padStart(2, "0")}</span>
              {link.label}
              <span className="mobile-nav-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          ))}
        </nav>
        <div className="mobile-menu-foot">
          <a className="btn btn-lime btn-block" href="#download" onClick={() => setMenuOpen(false)}>
            <Download size={18} aria-hidden="true" />
            免费下载 Shotcut
          </a>
          <div className="mobile-menu-links">
            <a href={SITE.repo} target="_blank" rel="noreferrer">
              <GitHubIcon size={16} /> GitHub 源码
            </a>
            <a href={SITE.features} target="_blank" rel="noreferrer">
              完整功能列表 ↗
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
