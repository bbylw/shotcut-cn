import { SITE } from "../data/site";
import { GitHubIcon } from "./icons";
import { LogoMark, Wordmark } from "./Logo";

const FOOTER_COLUMNS = [
  {
    title: "浏览",
    links: [
      { label: "功能亮点", href: "#features" },
      { label: "工作台", href: "#workbench" },
      { label: "格式与规格", href: "#formats" },
      { label: "下载", href: "#download" },
      { label: "常见问题", href: "#faq" },
    ],
  },
  {
    title: "参与",
    links: [
      { label: "GitHub 仓库", href: SITE.repo, external: true },
      { label: "问题反馈", href: `${SITE.repo}/issues`, external: true },
      { label: "更新日志", href: `${SITE.repo}/releases`, external: true },
      { label: "Transifex 翻译", href: SITE.transifex, external: true },
      { label: "官方论坛", href: SITE.forum, external: true },
    ],
  },
  {
    title: "官方资源",
    links: [
      { label: "Shotcut 官网", href: SITE.official, external: true },
      { label: "完整功能列表", href: SITE.features, external: true },
      { label: "官方下载页", href: `${SITE.official}download/`, external: true },
      { label: "路线图", href: SITE.roadmap, external: true },
      { label: "贡献指南", href: `${SITE.repo}/blob/master/CONTRIBUTING.md`, external: true },
    ],
  },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <a
              className="brand brand--footer"
              href="#top"
              aria-label="Shotcut 中文站，回到页面顶部"
            >
              <LogoMark size={38} />
              <Wordmark className="brand-word" />
            </a>
            <p>
              免费、开源、跨平台的视频编辑器。
              <br />
              由 Meltytech, LLC 与全球贡献者共同维护。
            </p>
            <div className="footer-social">
              <a href={SITE.repo} target="_blank" rel="noreferrer">
                <GitHubIcon size={17} />
                GitHub
              </a>
              <a href="https://www.youtube.com/@ShotcutApp" target="_blank" rel="noreferrer">
                YouTube
              </a>
              <a href="https://x.com/shotcutapp" target="_blank" rel="noreferrer">
                X
              </a>
              <a href="https://www.facebook.com/shotcutapp/" target="_blank" rel="noreferrer">
                Facebook
              </a>
            </div>
          </div>

          <nav className="footer-cols" aria-label="页脚导航">
            {FOOTER_COLUMNS.map((column) => (
              <div className="footer-col" key={column.title}>
                <h3>{column.title}</h3>
                <ul>
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        {...("external" in link && link.external
                          ? { target: "_blank", rel: "noreferrer" }
                          : {})}
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="footer-word" aria-hidden="true">
          shotcut
        </div>

        <div className="footer-bottom">
          <p>
            本站是非官方中文介绍站，与 Meltytech, LLC 无隶属关系。Shotcut 名称与标识归其权利人所有。
          </p>
          <p>界面截图来自 Shotcut 官方项目。Shotcut 采用 GPLv3 开源许可。</p>
          <a className="footer-top-link" href="#top">
            回到顶部 <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
