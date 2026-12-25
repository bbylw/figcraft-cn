import { useState } from "react";
import { look } from "../../data/site";

export default function LookGallery() {
  const [active, setActive] = useState(0);
  const item = look[active];

  const onKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      const next = (i + 1) % look.length;
      setActive(next);
      document.getElementById(`look-tab-${next}`)?.focus();
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = (i - 1 + look.length) % look.length;
      setActive(prev);
      document.getElementById(`look-tab-${prev}`)?.focus();
    }
  };

  return (
    <div className="look">
      <div className="look__list" role="tablist" aria-label="编辑器界面一览">
        {look.map((it, i) => (
          <button
            key={it.id}
            id={`look-tab-${i}`}
            type="button"
            role="tab"
            aria-selected={active === i}
            aria-controls="look-panel"
            tabIndex={active === i ? 0 : -1}
            className={`look__tab${active === i ? " is-on" : ""}`}
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            <span className="look__tab-no">{String(i + 1).padStart(2, "0")}</span>
            <span>
              <span className="look__tab-title">{it.title}</span>
              <span className="look__tab-kicker">{it.kicker}</span>
            </span>
          </button>
        ))}
      </div>

      <div
        className="look__stage"
        id="look-panel"
        role="tabpanel"
        aria-labelledby={`look-tab-${active}`}
      >
        <div className="look__chrome">
          <span className="stage__dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="look__file">{item.file ?? "figcraft-server · live session"}</span>
          <div className="look__nav">
            <button
              type="button"
              className="look__arrow"
              onClick={() => setActive((active - 1 + look.length) % look.length)}
              aria-label="上一张截图"
            >
              ←
            </button>
            <span className="look__count" aria-live="polite">
              {String(active + 1).padStart(2, "0")} / {String(look.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              className="look__arrow"
              onClick={() => setActive((active + 1) % look.length)}
              aria-label="下一张截图"
            >
              →
            </button>
          </div>
        </div>
        <figure className="look__fig">
          <img
            key={item.id}
            src={item.src}
            alt={item.alt}
            width={item.w}
            height={item.h}
            loading="lazy"
            decoding="async"
          />
          <figcaption className="look__cap" key={`cap-${item.id}`}>
            <h3>
              {item.title} <span className="muted">· {item.kicker}</span>
            </h3>
            <p>{item.desc}</p>
            {item.file && <code>{item.file}</code>}
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
