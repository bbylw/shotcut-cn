import { useCallback, useEffect, useRef, useState } from "react";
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
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const closeMenu = useCallback((restoreFocus = true) => {
    setMenuOpen(false);
    if (!restoreFocus) return;
    window.requestAnimationFrame(() => {
      const active = document.activeElement;
      if (!active || active === document.body || menuRef.current?.contains(active)) {
        toggleRef.current?.focus();
      }
    });
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const main = document.getElementById("main");
    const footer = document.querySelector<HTMLElement>(".site-footer");
    const skipLink = document.querySelector<HTMLElement>(".skip-link");
    const inertTargets = [main, footer, skipLink].filter((item): item is HTMLElement => !!item);
    inertTargets.forEach((element) => element.setAttribute("inert", ""));

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    const focusTimer = window.setTimeout(() => {
      menuRef.current?.querySelector<HTMLElement>("a")?.focus();
    }, 30);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      inertTargets.forEach((element) => element.removeAttribute("inert"));
    };
  }, [menuOpen, closeMenu]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 1020) setMenuOpen(false);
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
          <a
            className="brand"
            href="#top"
            aria-label="Shotcut，回到页面顶部"
            onClick={() => setMenuOpen(false)}
          >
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
            <a
              className="btn btn-lime btn-sm nav-cta"
              href="#download"
              onClick={() => setMenuOpen(false)}
            >
              <Download size={16} strokeWidth={2.2} aria-hidden="true" />
              下载
            </a>
            <button
              ref={toggleRef}
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "关闭菜单" : "打开菜单"}
              onClick={() => (menuOpen ? closeMenu() : setMenuOpen(true))}
            >
              {menuOpen ? (
                <X size={22} aria-hidden="true" />
              ) : (
                <Menu size={22} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
        <div className="scroll-progress" aria-hidden="true">
          <span style={{ transform: `scaleX(${progress})` }} />
        </div>
      </header>

      <div
        ref={menuRef}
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
              aria-current={activeSection === link.id ? "true" : undefined}
              onClick={() => closeMenu()}
            >
              <span className="mobile-nav-index">{String(index + 1).padStart(2, "0")}</span>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="mobile-menu-foot">
          <a className="btn btn-lime btn-block" href="#download" onClick={() => closeMenu()}>
            <Download size={18} aria-hidden="true" />
            免费下载 Shotcut
          </a>
          <div className="mobile-menu-links">
            <a href={SITE.repo} target="_blank" rel="noreferrer">
              <GitHubIcon size={16} /> GitHub 源码
            </a>
            <a href={SITE.features} target="_blank" rel="noreferrer">
              完整功能列表
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
