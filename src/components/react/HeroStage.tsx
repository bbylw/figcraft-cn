import { useEffect, useRef, useState } from "react";

type Tab = "ui" | "cli" | "mcp";
type Theme = "light" | "dark";

const TABS: { id: Tab; label: string }[] = [
  { id: "ui", label: "界面" },
  { id: "cli", label: "命令行" },
  { id: "mcp", label: "MCP" },
];

const COMMANDS: Record<Tab, { pre: string; main: string }> = {
  ui: { pre: "界面", main: "文件 ▸ 从模板新建… → 模板「仪表盘」" },
  cli: { pre: "$", main: "figcraft-cli run build-screen.json --out home.figcraft" },
  mcp: { pre: "mcp", main: 'file.newFromTemplate { "template": "dashboard" }' },
};

export default function HeroStage() {
  const [tab, setTab] = useState<Tab>("cli");
  const [theme, setTheme] = useState<Theme>("light");
  const pausedUntil = useRef(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      if (Date.now() < pausedUntil.current) return;
      setTab((prev) => {
        const i = TABS.findIndex((t) => t.id === prev);
        return TABS[(i + 1) % TABS.length].id;
      });
    }, 3200);
    return () => window.clearInterval(id);
  }, []);

  const pickTab = (next: Tab) => {
    pausedUntil.current = Date.now() + 12000;
    setTab(next);
  };

  const cmd = COMMANDS[tab];

  return (
    <div
      className="stage"
      role="group"
      aria-label="FigCraft 画布演示：切换明暗主题，并查看同一条命令在界面、命令行与 MCP 里的样子"
    >
      <div className="stage__window">
        <div className="stage__bar">
          <span className="stage__dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="stage__file">ridgeline-app.figcraft</span>
          <span className="stage__zoom">86%</span>
        </div>

        <div className="stage__canvas">
          <div className="stage__theme" role="group" aria-label="主题变量模式">
            <button
              type="button"
              className={theme === "light" ? "is-on" : ""}
              aria-pressed={theme === "light"}
              onClick={() => setTheme("light")}
            >
              Light
            </button>
            <button
              type="button"
              className={theme === "dark" ? "is-on" : ""}
              aria-pressed={theme === "dark"}
              onClick={() => setTheme("dark")}
            >
              Dark
            </button>
          </div>

          <div className="stage__frame">
            <span className="stage__frame-tag">
              Home · {theme === "light" ? "Light" : "Dark"}
            </span>
            <span className="stage__handle stage__handle--tl" aria-hidden="true" />
            <span className="stage__handle stage__handle--tr" aria-hidden="true" />
            <span className="stage__handle stage__handle--bl" aria-hidden="true" />
            <span className="stage__handle stage__handle--br" aria-hidden="true" />
            <img
              src={theme === "light" ? "/img/art-app-home.png" : "/img/art-app-home-dark.png"}
              alt={
                theme === "light"
                  ? "Ridgeline 首页浅色模式：问候语、搜索框、筛选标签、山景精选路线卡片、附近路线列表与底部标签栏"
                  : "同一 Ridgeline 首页在深色模式下，颜色由主题变量集合的 Dark 模式切换"
              }
              width="786"
              height="1704"
            />
          </div>

          <div className="stage__float stage__float--variants" aria-hidden="true">
            <div className="stage__floathead">
              <b>Button</b>
              <span>3 × 3</span>
            </div>
            <div className="stage__btn stage__btn--primary">Primary</div>
            <div className="stage__btn stage__btn--tonal">Tonal</div>
            <div className="stage__btn stage__btn--outline">Outline</div>
          </div>

          <div className="stage__float stage__float--glass" aria-hidden="true">
            <div className="stage__floathead">
              <b>Glass</b>
              <span>折射</span>
            </div>
            <div className="stage__orb" />
          </div>

          <span className="stage__cursor stage__cursor--agent" aria-hidden="true">
            ▸ Agent · layout.add
          </span>
          <span className="stage__cursor stage__cursor--human" aria-hidden="true">
            ● Maya
          </span>
        </div>

        <div className="stage__foot">
          <div className="stage__tabs" role="group" aria-label="同一命令的三种入口">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                className={tab === t.id ? "is-on" : ""}
                aria-pressed={tab === t.id}
                onClick={() => pickTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
          <code className="stage__cmd" key={tab}>
            <b>{cmd.pre} </b>
            {cmd.main}
          </code>
        </div>
      </div>
    </div>
  );
}
