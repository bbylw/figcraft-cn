import { useState } from "react";
import { agentTabs } from "../../data/site";

export default function AgentsTerminal() {
  const [tabId, setTabId] = useState<(typeof agentTabs)[number]["id"]>("render");
  const [copied, setCopied] = useState(false);
  const tab = agentTabs.find((t) => t.id === tabId) ?? agentTabs[0];

  const copy = async () => {
    const text = tab.lines
      .filter((l) => !l.c && l.t.trim())
      .map((l) => l.t)
      .join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="term" role="group" aria-label="figcraft-cli 命令示例">
      <div className="term__bar">
        <span className="stage__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <div className="term__tabs" role="tablist" aria-label="命令行示例分类">
          {agentTabs.map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tabId === t.id}
              className={`term__tab${tabId === t.id ? " is-on" : ""}`}
              onClick={() => setTabId(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
        <button type="button" className="term__copy" onClick={copy} aria-label="复制当前标签页的命令">
          {copied ? "已复制 ✓" : "复制命令"}
        </button>
      </div>
      <pre className="term__code" role="tabpanel" tabIndex={0}>
        <code>
          {tab.lines.map((l, i) => (
            <span key={i} className={l.c ? "c" : l.t ? "cmd" : ""}>
              {l.t || "\u00a0"}
              {"\n"}
            </span>
          ))}
        </code>
      </pre>
    </div>
  );
}
