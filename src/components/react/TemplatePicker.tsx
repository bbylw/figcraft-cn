import { useState } from "react";
import { site, templates } from "../../data/site";

export default function TemplatePicker() {
  const [name, setName] = useState("ridgeline-app");
  const [tplId, setTplId] = useState(templates[0].id);
  const tpl = templates.find((t) => t.id === tplId) ?? templates[0];
  const clean = (name || "untitled").trim();

  return (
    <div className="dlg" role="group" aria-label="FigCraft 的从模板新建对话框">
      <div className="dlg__head">
        <span>从模板新建</span>
        <code>file.newFromTemplate</code>
      </div>

      <div className="dlg__body">
        <div>
          <label className="dlg__label" htmlFor="dlg-name">
            文件名 <span>{clean}.figcraft</span>
          </label>
          <div className="dlg__inputwrap">
            <input
              id="dlg-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              spellCheck={false}
              autoComplete="off"
              aria-label="文件名"
            />
            <span className="dlg__ext">.figcraft</span>
          </div>
        </div>

        <div>
          <div className="dlg__label">
            选择入门模板 <span>{templates.length} 个模板 · 由原创合成内容在代码中构建</span>
          </div>
          <div className="dlg__list" role="listbox" aria-label="入门模板">
            {templates.map((t, i) => (
              <button
                key={t.id}
                type="button"
                role="option"
                aria-selected={tplId === t.id}
                className={`dlg__t${tplId === t.id ? " is-on" : ""}`}
                onClick={() => setTplId(t.id)}
              >
                <span className="dlg__t-no" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="dlg__t-text">
                  <b>{t.label}</b>
                  <span>{t.spec}</span>
                </span>
                <span className="dlg__t-tick" aria-hidden="true">
                  ✓
                </span>
              </button>
            ))}
          </div>
        </div>

        <pre className="dlg__cmd" aria-live="polite">
          <b>file.newFromTemplate</b> {"{ "}
          {`"name": "${clean}", "template": "${tpl.id}"`}
          {" }"}
        </pre>

        <div className="dlg__foot">
          <span className="dlg__hint">
            首页的「模板」标签页，或「文件 ▸ 从模板新建…」都能打开这九个入门文件；脚本与智能体同样能打开它们。
          </span>
          <a className="btn btn--dark btn--sm" href={site.latest}>
            下载 FigCraft
          </a>
        </div>
      </div>
    </div>
  );
}
