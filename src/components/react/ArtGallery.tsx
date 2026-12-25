import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { prints } from "../../data/site";

const CATS = ["全部", "界面", "矢量", "玻璃", "图表", "编辑器"] as const;

export default function ArtGallery() {
  const [cat, setCat] = useState<(typeof CATS)[number]>("全部");
  const [open, setOpen] = useState<number | null>(null);
  const closeBtn = useRef<HTMLButtonElement | null>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const items = useMemo(
    () => (cat === "全部" ? prints : prints.filter((p) => p.cat === cat)),
    [cat],
  );

  const close = useCallback(() => setOpen(null), []);

  useEffect(() => {
    if (open === null) return;
    lastFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? i : (i + 1) % items.length));
      if (e.key === "ArrowLeft")
        setOpen((i) => (i === null ? i : (i - 1 + items.length) % items.length));
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      lastFocus.current?.focus?.();
    };
  }, [open, items.length, close]);

  const current = open !== null ? items[open] : null;

  return (
    <div className="gallery">
      <div className="chips" role="group" aria-label="按类别筛选作品">
        {CATS.map((c) => (
          <button
            key={c}
            type="button"
            className={`chip${cat === c ? " is-on" : ""}`}
            aria-pressed={cat === c}
            onClick={() => {
              setCat(c);
              setOpen(null);
            }}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="artgrid">
        {items.map((p, i) => (
          <button
            key={p.src}
            type="button"
            className={`art${p.span ? ` art--${p.span}` : ""}`}
            onClick={() => setOpen(i)}
            aria-label={`放大查看：${p.title}`}
            style={{ animationDelay: `${Math.min(i, 6) * 45}ms` }}
          >
            <span className="art__imgwrap">
              <img src={p.src} alt={p.alt} width={p.w} height={p.h} loading="lazy" decoding="async" />
            </span>
            <span className="art__meta">
              <span>
                <span className="art__title">{p.title}</span>
                <span className="art__sub">{p.meta}</span>
              </span>
              <span className="art__cat">{p.cat}</span>
            </span>
          </button>
        ))}
      </div>

      {current && open !== null && (
        <div
          className="lbox"
          role="dialog"
          aria-modal="true"
          aria-label={`作品检视：${current.title}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) close();
          }}
        >
          <div className="lbox__backdrop" onClick={close} />
          <div className="lbox__panel">
            <div className="lbox__top">
              <div className="lbox__meta">
                <span className="lbox__count">
                  {String(open + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                </span>
                <span className="lbox__title">{current.title}</span>
                <code className="lbox__file">{current.meta}</code>
              </div>
              <div className="lbox__controls">
                {items.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="lbox__btn"
                      onClick={() =>
                        setOpen((i) => (i === null ? i : (i - 1 + items.length) % items.length))
                      }
                      aria-label="上一张"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      className="lbox__btn"
                      onClick={() => setOpen((i) => (i === null ? i : (i + 1) % items.length))}
                      aria-label="下一张"
                    >
                      →
                    </button>
                  </>
                )}
                <button
                  ref={closeBtn}
                  type="button"
                  className="lbox__btn lbox__btn--close"
                  onClick={close}
                  aria-label="关闭检视"
                >
                  关闭 · Esc
                </button>
              </div>
            </div>
            <div className="lbox__stage">
              <img src={current.src} alt={current.alt} width={current.w} height={current.h} />
            </div>
            <p className="lbox__cap">
              <span>
                {current.values.join(" · ")} — 完全由 FigCraft 命令 API 构建，并由自带渲染器以 2 倍分辨率导出。
              </span>
              <span className="lbox__hint">
                {items.length > 1 ? "← → 切换 · Esc 关闭" : "Esc 关闭"}
              </span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
