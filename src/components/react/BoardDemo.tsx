import { useEffect, useMemo, useState } from "react";
import { boardDemo } from "../../data/site";

type Note = { id: string; text: string; votes: number };

function fmt(sec: number) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

export default function BoardDemo() {
  const [seconds, setSeconds] = useState(boardDemo.timerStart);
  const [running, setRunning] = useState(true);
  const [showResults, setShowResults] = useState(false);

  const initialVotes = useMemo(() => {
    const map: Record<string, number> = {};
    for (const col of boardDemo.columns) {
      for (const n of col.notes) map[n.id] = n.votes;
    }
    return map;
  }, []);
  const [votes, setVotes] = useState<Record<string, number>>(initialVotes);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          window.clearInterval(id);
          setRunning(false);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const vote = (id: string) => {
    setVotes((v) => ({ ...v, [id]: v[id] + 1 }));
  };

  const ranked = useMemo(() => {
    const all = boardDemo.columns.flatMap((c) => c.notes.map((n) => ({ ...n })));
    return all
      .map((n) => ({ ...n, votes: votes[n.id] ?? n.votes }))
      .sort((a, b) => b.votes - a.votes);
  }, [votes]);
  const maxVotes = Math.max(1, ...ranked.map((n) => n.votes));

  return (
    <div className="bd" role="group" aria-label="画板交互演示：Sprint 14 回顾与流程图">
      <div className="bd__top">
        <span className="bd__title">{boardDemo.title}</span>
        <div className="bd__timer">
          <span className={`bd__clock${seconds <= 30 ? " is-low" : ""}`} aria-live="off">
            {fmt(seconds)}
          </span>
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            aria-label={running ? "暂停计时器" : "继续计时器"}
          >
            {running ? "暂停" : "继续"}
          </button>
          <button type="button" onClick={() => setSeconds((s) => s + 60)} aria-label="加一分钟">
            +1 分
          </button>
          <button
            type="button"
            onClick={() => {
              setSeconds(boardDemo.timerStart);
              setRunning(true);
            }}
            aria-label="重置计时器"
          >
            重置
          </button>
          <button
            type="button"
            className="bd__results"
            aria-expanded={showResults}
            onClick={() => setShowResults((v) => !v)}
          >
            {showResults ? "收起" : "结果"}
          </button>
        </div>
      </div>

      <div className="bd__cols">
        {boardDemo.columns.map((col) => (
          <div key={col.id} className={`bd__col bd__col--${col.tone}`}>
            <span className="bd__colhead">{col.label}</span>
            {col.notes.map((n) => {
              const v = votes[n.id] ?? n.votes;
              return (
                <button
                  key={n.id}
                  type="button"
                  className={`bd__note${v > n.votes ? " is-voted" : ""}`}
                  onClick={() => vote(n.id)}
                  aria-label={`${n.text}，当前 ${v} 票，点击加一票`}
                >
                  {n.text}
                  <span className="bd__votes" key={v}>
                    {v}
                  </span>
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <p className="bd__hint">点一张便签就投一票 · 计时器与投票都在同一个实时会话里</p>

      {showResults && (
        <div className="bd__rank">
          <div className="bd__rank-title">
            <span>投票结果</span>
            <span>实时统计</span>
          </div>
          {ranked.map((n) => (
            <div key={n.id} className="bd__rank-row">
              <div>
                <span>{n.text}</span>
                <div className="bd__bar">
                  <i style={{ width: `${(n.votes / maxVotes) * 100}%` }} />
                </div>
              </div>
              <b>{n.votes}</b>
            </div>
          ))}
        </div>
      )}

      <div className="bd__flow" aria-label="由流程图模板生成的拉取请求流程">
        <svg viewBox="0 0 900 236" role="img" aria-label="流程图：Open a PR 到 Reviewer on call，到 Approved?，是则 Merge 并 Ship it，否则 Address comments 后回到 Reviewer on call">
          <defs>
            <marker
              id="bd-arrow"
              viewBox="0 0 8 8"
              refX="7"
              refY="4"
              markerWidth="7"
              markerHeight="7"
              orient="auto"
            >
              <path d="M0 0 L8 4 L0 8 Z" fill="#4b5a55" />
            </marker>
          </defs>
          <g
            fontFamily="'Work Sans', 'PingFang SC', 'Microsoft YaHei', sans-serif"
            fontSize="13"
            fill="#1c2420"
            textAnchor="middle"
          >
            {/* connectors */}
            <line x1="130" y1="70" x2="152" y2="70" stroke="#4b5a55" strokeWidth="1.6" markerEnd="url(#bd-arrow)" />
            <line x1="306" y1="70" x2="396" y2="72" stroke="#4b5a55" strokeWidth="1.6" markerEnd="url(#bd-arrow)" />
            <line x1="540" y1="72" x2="562" y2="72" stroke="#4b5a55" strokeWidth="1.6" markerEnd="url(#bd-arrow)" />
            <line x1="686" y1="72" x2="739" y2="72" stroke="#4b5a55" strokeWidth="1.6" markerEnd="url(#bd-arrow)" />
            <line x1="470" y1="124" x2="470" y2="157" stroke="#4b5a55" strokeWidth="1.6" markerEnd="url(#bd-arrow)" />
            <path
              d="M395 186 H230 V106"
              fill="none"
              stroke="#4b5a55"
              strokeWidth="1.6"
              markerEnd="url(#bd-arrow)"
            />

            {/* labels */}
            <text x="551" y="63" fontSize="11" fill="#4b5a55">
              Yes
            </text>
            <text x="480" y="146" fontSize="11" fill="#4b5a55">
              No
            </text>

            {/* shapes */}
            <ellipse cx="70" cy="70" rx="60" ry="28" fill="#b9e59b" stroke="#2f6b2c" strokeWidth="1.4" />
            <text x="70" y="74">Open a PR</text>

            <rect x="156" y="38" width="150" height="64" rx="9" fill="#a9cbff" stroke="#1f4f99" strokeWidth="1.4" />
            <text x="231" y="75">Reviewer on call</text>

            <polygon
              points="470,20 540,72 470,124 400,72"
              fill="#f6dd86"
              stroke="#a98418"
              strokeWidth="1.4"
            />
            <text x="470" y="77">Approved?</text>

            <rect x="564" y="44" width="122" height="56" rx="9" fill="#a9cbff" stroke="#1f4f99" strokeWidth="1.4" />
            <text x="625" y="76">Merge</text>

            <ellipse cx="800" cy="72" rx="58" ry="28" fill="#b9e59b" stroke="#2f6b2c" strokeWidth="1.4" />
            <text x="800" y="76">Ship it</text>

            <rect x="394" y="160" width="152" height="52" rx="9" fill="#f6c48c" stroke="#9a5b18" strokeWidth="1.4" />
            <text x="470" y="191">Address comments</text>
          </g>
        </svg>
      </div>
    </div>
  );
}
