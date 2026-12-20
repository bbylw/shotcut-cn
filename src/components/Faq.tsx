import { useState } from "react";
import { Plus } from "lucide-react";
import { FAQS, SITE } from "../data/site";
import { ArrowUpRightIcon } from "./icons";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="section faq" id="faq" aria-labelledby="faq-title">
      <div className="container faq-grid">
        <div className="faq-intro" data-reveal>
          <p className="chapter chapter--dark">
            <span className="chapter-no">05</span>
            问答
          </p>
          <h2 id="faq-title" className="section-title">
            开剪之前，
            <br />
            你可能想知道。
          </h2>
          <p className="faq-lead">
            从许可协议到电脑配置，这里整理了第一次使用 Shotcut 时最常被问到的问题。
          </p>

          <div className="faq-help">
            <p>还想再问一句？</p>
            <div className="faq-help-links">
              <a href={`${SITE.repo}/issues`} target="_blank" rel="noreferrer">
                在 GitHub 提问
                <ArrowUpRightIcon />
              </a>
              <a href={SITE.forum} target="_blank" rel="noreferrer">
                前往官方论坛
                <ArrowUpRightIcon />
              </a>
            </div>
          </div>
        </div>

        <div className="faq-list" data-reveal>
          {FAQS.map((faq, index) => {
            const open = openIndex === index;
            return (
              <div className={`faq-item${open ? " is-open" : ""}`} key={faq.question}>
                <h3>
                  <button
                    type="button"
                    id={`faq-q-${index}`}
                    aria-expanded={open}
                    aria-controls={`faq-a-${index}`}
                    onClick={() => setOpenIndex(open ? null : index)}
                  >
                    <span className="faq-q-no">{String(index + 1).padStart(2, "0")}</span>
                    <span className="faq-q-text">{faq.question}</span>
                    <span className="faq-icon" aria-hidden="true">
                      <Plus size={20} strokeWidth={2.2} />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-a-${index}`}
                  className="faq-a"
                  role="region"
                  aria-labelledby={`faq-q-${index}`}
                  inert={!open}
                >
                  <div className="faq-a-inner">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
