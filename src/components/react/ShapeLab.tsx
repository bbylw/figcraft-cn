import { useState } from "react";
import { shapeOps, shaderSwatches } from "../../data/site";

type OpId = (typeof shapeOps)[number]["id"];

const PEAKS = "M40 250 L160 90 L219.6 195.9 L280 130 L370 250 Z";
const SUN = { cx: 268, cy: 122, r: 40 };

export default function ShapeLab() {
  const [opId, setOpId] = useState<OpId>("union");
  const [copied, setCopied] = useState(false);
  const op = shapeOps.find((o) => o.id === opId) ?? shapeOps[0];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(op.cmd);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const cmdLines = op.cmd.split("\n");
  const gid = `lab-g-${opId}`;
  const sid = `lab-s-${opId}`;
  const maskId = `lab-m-${opId}`;
  const maskSunId = `lab-ms-${opId}`;
  const clipId = `lab-c-${opId}`;

  return (
    <div className="lab__grid">
      <div className="lab__board">
        <div className="lab__ops" role="group" aria-label="选择布尔运算">
          {shapeOps.map((o) => (
            <button
              key={o.id}
              type="button"
              className={`lab__op${opId === o.id ? " is-on" : ""}`}
              aria-pressed={opId === o.id}
              onClick={() => setOpId(o.id)}
            >
              {o.label} <em>{o.en}</em>
            </button>
          ))}
        </div>

        <div className="lab__canvas">
          <span className="lab__canvas-tag">peak-a + peak-b · sun</span>
          <span className="lab__size">420 × 300</span>
          <svg
            key={opId}
            viewBox="0 0 420 300"
            role="img"
            aria-label={`布尔运算演示：${op.label}。两座山峰与一轮太阳${op.note}`}
          >
            <defs>
              <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#2bf0bd" />
                <stop offset="1" stopColor="#067a5e" />
              </linearGradient>
              <radialGradient id={sid} cx="0.35" cy="0.3" r="0.85">
                <stop offset="0" stopColor="#fde68a" />
                <stop offset="1" stopColor="#e8612c" />
              </radialGradient>
              <mask id={maskId}>
                <rect x="0" y="0" width="420" height="300" fill="#fff" />
                <circle cx={SUN.cx} cy={SUN.cy} r={SUN.r} fill="#000" />
              </mask>
              <mask id={maskSunId}>
                <rect x="0" y="0" width="420" height="300" fill="#fff" />
                <path d={PEAKS} fill="#000" />
              </mask>
              <clipPath id={clipId}>
                <path d={PEAKS} />
              </clipPath>
            </defs>

            {opId === "union" && (
              <g>
                <circle cx={SUN.cx} cy={SUN.cy} r={SUN.r} fill={`url(#${sid})`} />
                <path d={PEAKS} fill={`url(#${gid})`} stroke="#8ef5d6" strokeWidth="1.2" />
              </g>
            )}

            {opId === "subtract" && (
              <g>
                <path
                  d={PEAKS}
                  fill={`url(#${gid})`}
                  stroke="#8ef5d6"
                  strokeWidth="1.2"
                  mask={`url(#${maskId})`}
                />
                <circle
                  cx={SUN.cx}
                  cy={SUN.cy}
                  r={SUN.r}
                  fill="none"
                  stroke="#f2c14e"
                  strokeWidth="1.6"
                  strokeDasharray="5 5"
                />
              </g>
            )}

            {opId === "intersect" && (
              <g>
                <path
                  d={PEAKS}
                  fill="rgba(255,255,255,0.05)"
                  stroke="rgba(255,255,255,0.28)"
                  strokeWidth="1.2"
                  strokeDasharray="5 5"
                />
                <circle
                  cx={SUN.cx}
                  cy={SUN.cy}
                  r={SUN.r}
                  fill={`url(#${sid})`}
                  clipPath={`url(#${clipId})`}
                />
              </g>
            )}

            {opId === "exclude" && (
              <g>
                <path
                  d={PEAKS}
                  fill={`url(#${gid})`}
                  stroke="#8ef5d6"
                  strokeWidth="1"
                  mask={`url(#${maskId})`}
                />
                <circle
                  cx={SUN.cx}
                  cy={SUN.cy}
                  r={SUN.r}
                  fill={`url(#${sid})`}
                  mask={`url(#${maskSunId})`}
                />
              </g>
            )}

            <g
              fontFamily="'JetBrains Mono', ui-monospace, monospace"
              fontSize="10"
              fill="#7f9a90"
              letterSpacing="0.04em"
            >
              <text x="40" y="274">peaks</text>
              <text x={SUN.cx - 12} y={SUN.cy - SUN.r - 10}>sun</text>
            </g>
          </svg>
        </div>

        <div className="lab__shaders" aria-label="着色器填充：波浪、圆环、旋涡、等离子">
          {shaderSwatches.map((s) => (
            <div key={s.id} className={`shader shader--${s.id}`} role="img" aria-label={`着色器：${s.label}`}>
              <span>
                {s.label} · {s.en}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="lab__side">
        <span className="eyebrow">Geometry lab · 几何实验室</span>
        <h3 className="h3">操作数还在，只是换了个形状。</h3>
        <p className="lab__note">
          {op.note} 布尔组里的每一个操作数都能在画布上单独拖动，结果随每次拖拽实时重算；
          再叠上渐变、着色器或玻璃，全在同一个文件里完成。
        </p>
        <pre className="lab__cmd" aria-live="polite">
          <span className="lab__cmd-fn">{cmdLines[0]}</span>
          {"\n"}
          {cmdLines.slice(1).map((line, i) => (
            <span key={i}>
              {line.split(/("[^"]*")/g).map((part, j) =>
                part.startsWith('"') ? (
                  <span key={j} className="lab__cmd-str">
                    {part}
                  </span>
                ) : (
                  <span key={j}>{part}</span>
                ),
              )}
              {"\n"}
            </span>
          ))}
        </pre>
        <div className="lab__actions">
          <button type="button" className="lab__copy" onClick={copy}>
            {copied ? "已复制 ✓" : "复制这条命令"}
          </button>
          <span className="lab__meta">400+ 条命令之一 · 界面点得到，脚本也写得出</span>
        </div>
      </div>
    </div>
  );
}
