import React from "react";

/* ============================================================
   Little animated illustrations for the wrap slides.
   Rule of thumb: an element's normal style is its finished pose,
   and the animation plays INTO it — so the still (share) copy,
   which has animations switched off, shows the finished picture.
   Looping bits (swings, bubbles, rain) sit still at rest.
   ============================================================ */

const V = (o) => o; // style helper for custom properties

// ---------- art that sits above a slide's words ----------
function Floodlight() {
  const lamps = [];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) lamps.push([r, c]);
  return (
    <svg viewBox="0 0 200 120" className="art-svg">
      <g className="art-fl-glow"><ellipse cx="100" cy="34" rx="70" ry="30" /></g>
      <rect x="96" y="58" width="8" height="62" rx="2" className="art-steel" />
      <rect x="62" y="12" width="76" height="46" rx="6" className="art-fl-head" />
      {lamps.map(([r, c], i) => (
        <circle key={i} cx={74 + c * 17.3} cy={23 + r * 12.5} r="5" className="art-lamp" style={V({ "--d": i * 0.6 })} />
      ))}
    </svg>
  );
}

function Tickets({ n }) {
  const angles = [-26, -13, 0, 13, 26];
  return (
    <svg viewBox="0 0 220 120" className="art-svg">
      {angles.map((a, i) => (
        <g key={i} className="art-ticket" style={V({ "--r": `${a}deg`, "--d": i })}>
          <rect x="82" y="8" width="56" height="100" rx="7" className={`art-ticket-body ${i === 4 ? "top" : ""}`} />
          <line x1="86" x2="134" y1="78" y2="78" className="art-perf" />
          <rect x="92" y="20" width="36" height="6" rx="3" className="art-ticket-ln" />
          <rect x="92" y="32" width="24" height="5" rx="2.5" className="art-ticket-ln dim" />
          {i === 4 && <text x="110" y="100" textAnchor="middle" className="art-ticket-n">{n}</text>}
        </g>
      ))}
    </svg>
  );
}

function BusToBridge() {
  return (
    <svg viewBox="0 0 240 110" className="art-svg">
      <line x1="0" x2="240" y1="96" y2="96" className="art-road" />
      <line x1="0" x2="240" y1="96" y2="96" className="art-road-dash" />
      {/* the stand */}
      <g className="art-stand">
        <path d="M168 96 V52 L236 40 V96 Z" />
        <rect x="222" y="14" width="4" height="30" className="art-steel" />
        <rect x="214" y="8" width="20" height="9" rx="2" className="art-fl-head" />
        <circle cx="219" cy="12.5" r="2.2" className="art-lamp static" /><circle cx="224" cy="12.5" r="2.2" className="art-lamp static" /><circle cx="229" cy="12.5" r="2.2" className="art-lamp static" />
      </g>
      {/* the coach */}
      <g className="art-bus">
        <rect x="26" y="52" width="104" height="38" rx="9" className="art-bus-body" />
        {[0, 1, 2, 3, 4].map((k) => <rect key={k} x={34 + k * 18} y="59" width="13" height="12" rx="2.5" className="art-bus-win" />)}
        <rect x="120" y="59" width="8" height="18" rx="2" className="art-bus-win" />
        <rect x="26" y="78" width="104" height="4" className="art-bus-stripe" />
        <g className="art-wheel" style={V({ "--cx": "48px", "--cy": "90px" })}><circle cx="48" cy="90" r="8" /><line x1="48" y1="83" x2="48" y2="97" /></g>
        <g className="art-wheel" style={V({ "--cx": "110px", "--cy": "90px" })}><circle cx="110" cy="90" r="8" /><line x1="110" y1="83" x2="110" y2="97" /></g>
      </g>
    </svg>
  );
}

function GoalNet() {
  const v = [], h = [];
  for (let i = 0; i <= 10; i++) v.push(60 + i * 10);
  for (let j = 0; j <= 5; j++) h.push(24 + j * 12);
  return (
    <svg viewBox="0 0 220 120" className="art-svg">
      <g className="art-net">
        {v.map((x) => <line key={`v${x}`} x1={x} x2={x} y1="24" y2="84" />)}
        {h.map((y) => <line key={`h${y}`} x1="60" x2="160" y1={y} y2={y} />)}
      </g>
      <path d="M56 100 V20 H164 V100" className="art-posts" />
      <line x1="20" x2="200" y1="100" y2="100" className="art-turf" />
      <g className="art-ball-shot"><Ball cx={132} cy={60} r={11} /></g>
    </svg>
  );
}
function Ball({ cx, cy, r }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} className="art-ball" />
      <path d={`M${cx} ${cy - r * 0.42} l${r * 0.4} ${r * 0.3} l-${r * 0.15} ${r * 0.47} h-${r * 0.5} l-${r * 0.15} -${r * 0.47} Z`} className="art-ball-patch" />
    </g>
  );
}

function StormCloud() {
  return (
    <svg viewBox="0 0 220 120" className="art-svg">
      <polygon points="118,58 104,84 116,84 106,110 132,76 120,76 130,58" className="art-bolt" />
      {[70, 90, 150, 165, 80, 140].map((x, i) => <line key={i} x1={x} x2={x - 4} y1="62" y2="74" className="art-rain" style={V({ "--d": i * 1.6 })} />)}
      <g className="art-cloud">
        <circle cx="82" cy="42" r="22" /><circle cx="112" cy="30" r="28" /><circle cx="144" cy="42" r="22" /><rect x="62" y="40" width="102" height="24" rx="12" />
      </g>
    </svg>
  );
}

function CoinStacks() {
  const stacks = [[70, 3], [110, 5], [150, 7]];
  let k = 0;
  return (
    <svg viewBox="0 0 220 120" className="art-svg">
      <g className="art-note"><rect x="154" y="6" width="42" height="22" rx="3" /><text x="175" y="22" textAnchor="middle">£</text></g>
      {stacks.map(([x, n]) =>
        Array.from({ length: n }).map((_, i) => {
          const d = k++;
          return (
            <g key={`${x}-${i}`} className="art-coin" style={V({ "--d": d * 0.55 })}>
              <ellipse cx={x} cy={104 - i * 8} rx="18" ry="6" className="art-coin-side" />
              <ellipse cx={x} cy={101 - i * 8} rx="18" ry="6" className="art-coin-top" />
            </g>
          );
        })
      )}
    </svg>
  );
}

function PubSign({ name }) {
  const initials = String(name || "").replace(/^the\s+/i, "").split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase() || "EOS";
  return (
    <svg viewBox="0 0 220 124" className="art-svg">
      <path d="M40 8 V120 M40 18 H150 M40 40 L70 18" className="art-bracket" />
      <circle cx="150" cy="18" r="3" className="art-steel" />
      <g className="art-sign">
        <line x1="112" x2="112" y1="18" y2="34" className="art-chain" /><line x1="188" x2="188" y1="18" y2="34" className="art-chain" />
        <rect x="100" y="32" width="100" height="78" rx="8" className="art-sign-board" />
        <rect x="107" y="39" width="86" height="64" rx="5" className="art-sign-inner" />
        <text x="150" y="82" textAnchor="middle" className="art-sign-txt">{initials}</text>
      </g>
    </svg>
  );
}

function Receipt({ s }) {
  const rows = [
    s.cheap ? ["CHEAPEST", `£${Number(s.cheap.price).toFixed(2)}`] : null,
    s.dear ? ["DEAREST", `£${Number(s.dear.price).toFixed(2)}`] : null,
    s.session ? ["BIG DAY", `${s.session.q} PTS`] : null,
  ].filter(Boolean);
  return (
    <svg viewBox="0 0 220 124" className="art-svg">
      <defs><clipPath id="artRcptClip"><rect x="40" y="14" width="140" height="120" /></clipPath></defs>
      <g clipPath="url(#artRcptClip)">
        <g className="art-receipt">
          <path d="M62 14 H158 V112 l-8 6 l-8 -6 l-8 6 l-8 -6 l-8 6 l-8 -6 l-8 6 l-8 -6 l-8 6 l-8 -6 l-8 6 l-8 -6 Z" className="art-paper" />
          <text x="110" y="30" textAnchor="middle" className="art-rc-h">THE BAR BILL</text>
          <line x1="70" x2="150" y1="37" y2="37" className="art-rc-dash" />
          {rows.map(([l, v], i) => (
            <g key={l}><text x="70" y={54 + i * 16} className="art-rc-t">{l}</text><text x="150" y={54 + i * 16} textAnchor="end" className="art-rc-t b">{v}</text></g>
          ))}
          <line x1="70" x2="150" y1={60 + rows.length * 16} y2={60 + rows.length * 16} className="art-rc-dash" />
          <text x="110" y={76 + rows.length * 16} textAnchor="middle" className="art-rc-t">CHEERS</text>
        </g>
      </g>
      <rect x="48" y="6" width="124" height="12" rx="6" className="art-printer" />
    </svg>
  );
}

function Horseshoe() {
  return (
    <svg viewBox="0 0 220 120" className="art-svg">
      {[[52, 30, 0], [170, 24, 1.5], [160, 92, 3], [60, 96, 4.5], [110, 10, 6]].map(([x, y, d], i) => (
        <path key={i} d={`M${x} ${y - 8} L${x + 2.2} ${y - 2.2} L${x + 8} ${y} L${x + 2.2} ${y + 2.2} L${x} ${y + 8} L${x - 2.2} ${y + 2.2} L${x - 8} ${y} L${x - 2.2} ${y - 2.2} Z`} className="art-sparkle" style={V({ "--d": d })} />
      ))}
      <g className="art-shoe">
        <path d="M80 30 C80 98, 140 98, 140 30" className="art-shoe-arc" />
        {[[82, 42], [86, 62], [98, 78], [122, 78], [134, 62], [138, 42]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.6" className="art-shoe-nail" />)}
      </g>
    </svg>
  );
}

function TapPour() {
  return (
    <svg viewBox="0 0 220 124" className="art-svg">
      <defs><clipPath id="artTapGlass"><path d="M96 66 H136 L132 118 H100 Z" /></clipPath></defs>
      <rect x="60" y="30" width="100" height="14" rx="4" className="art-font" />
      <rect x="108" y="44" width="10" height="12" className="art-steel" />
      <g className="art-handle"><rect x="107" y="2" width="12" height="30" rx="5" className="art-handle-body" /></g>
      <rect x="110" y="56" width="6" height="58" className="art-stream" />
      <g clipPath="url(#artTapGlass)">
        <g className="art-tap-fill"><rect x="90" y="72" width="60" height="50" className="art-stout" /><rect x="90" y="66" width="60" height="8" className="art-head" /></g>
      </g>
      <path d="M96 66 H136 L132 118 H100 Z" className="art-glass-line" />
    </svg>
  );
}

function CrystalBall() {
  return (
    <svg viewBox="0 0 220 124" className="art-svg">
      <defs>
        <radialGradient id="artOrb" cx="40%" cy="35%" r="70%"><stop offset="0" stopColor="#ffffff" stopOpacity=".9" /><stop offset=".35" stopColor="#c7b6ff" stopOpacity=".8" /><stop offset="1" stopColor="#4a2bb0" stopOpacity=".9" /></radialGradient>
        <clipPath id="artOrbClip"><circle cx="110" cy="54" r="42" /></clipPath>
      </defs>
      <ellipse cx="110" cy="54" rx="54" ry="54" className="art-orb-glow" />
      <circle cx="110" cy="54" r="42" fill="url(#artOrb)" />
      <g clipPath="url(#artOrbClip)">
        <g className="art-mist"><ellipse cx="100" cy="60" rx="34" ry="10" /><ellipse cx="124" cy="46" rx="26" ry="8" /></g>
      </g>
      <path d="M82 96 H138 L146 116 H74 Z" className="art-orb-stand" />
      {[[58, 24, 0], [164, 30, 2], [160, 86, 4]].map(([x, y, d], i) => <circle key={i} cx={x} cy={y} r="3" className="art-twinkle" style={V({ "--d": d })} />)}
    </svg>
  );
}

function TurnAround() {
  return (
    <svg viewBox="0 0 220 120" className="art-svg">
      <rect x="30" y="26" width="160" height="80" rx="6" className="art-pitch" />
      <line x1="110" x2="110" y1="26" y2="106" className="art-pitch" />
      <circle cx="110" cy="66" r="14" className="art-pitch" />
      <text x="40" y="70" className="art-end-l">MHL</text>
      <text x="180" y="70" textAnchor="end" className="art-end-l">SHED</text>
      <g className="art-swap">
        <path d="M70 18 A50 24 0 0 1 150 18" className="art-swap-arrow" />
        <polygon points="150,10 160,20 146,24" className="art-swap-head" />
      </g>
    </svg>
  );
}

function Turnstile() {
  return (
    <svg viewBox="0 0 220 124" className="art-svg">
      <rect x="64" y="40" width="36" height="80" rx="6" className="art-ts-post" />
      <rect x="120" y="40" width="36" height="80" rx="6" className="art-ts-post" />
      <circle cx="82" cy="52" r="4" className="art-ts-light" />
      <g className="art-ts-arms" style={V({ "--cx": "110px", "--cy": "70px" })}>
        <line x1="110" y1="70" x2="148" y2="70" /><line x1="110" y1="70" x2="91" y2="37" /><line x1="110" y1="70" x2="91" y2="103" />
        <circle cx="110" cy="70" r="7" className="art-ts-hub" />
      </g>
    </svg>
  );
}

function Company({ solo }) {
  if (solo) {
    return (
      <svg viewBox="0 0 220 124" className="art-svg">
        <g className="art-moon"><circle cx="150" cy="38" r="26" /><circle cx="140" cy="30" r="5" className="art-crater" /><circle cx="158" cy="46" r="3.5" className="art-crater" /></g>
        {[[40, 20, 0], [76, 44, 2], [190, 80, 4], [100, 14, 3]].map(([x, y, d], i) => <circle key={i} cx={x} cy={y} r="2" className="art-twinkle" style={V({ "--d": d })} />)}
        <rect x="20" y="112" width="180" height="8" rx="3" className="art-bar" />
        <g className="art-lone-pint"><Pint x={82} y={62} /></g>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 220 124" className="art-svg">
      <g className="art-clink-l"><Pint x={60} y={44} /></g>
      <g className="art-clink-r"><Pint x={116} y={44} /></g>
      <g className="art-clink-burst">{[0, 45, 90, 135, 180].map((a) => <line key={a} x1="110" y1="30" x2={110 + 16 * Math.cos(((a + 180) * Math.PI) / 180)} y2={30 + 16 * Math.sin(((a + 180) * Math.PI) / 180)} />)}</g>
    </svg>
  );
}
function Pint({ x, y }) {
  return (
    <g>
      <path d={`M${x} ${y} H${x + 44} L${x + 40} ${y + 62} H${x + 4} Z`} className="art-pint-dark" />
      <path d={`M${x} ${y} H${x + 44} L${x + 43} ${y + 10} H${x + 1} Z`} className="art-pint-head" />
      <path d={`M${x} ${y} H${x + 44} L${x + 40} ${y + 62} H${x + 4} Z`} className="art-glass-line" />
    </g>
  );
}

function Fireworks() {
  const bursts = [[60, 46, 0, "a"], [160, 36, 1.2, "b"], [112, 80, 2.4, "c"]];
  return (
    <svg viewBox="0 0 220 124" className="art-svg">
      {bursts.map(([x, y, d, c]) => (
        <g key={c} className={`art-burst ${c}`} style={V({ "--d": d, "--x": `${x}px`, "--y": `${y}px` })}>
          {Array.from({ length: 12 }).map((_, i) => {
            const a = (i / 12) * Math.PI * 2;
            return <line key={i} x1={x + Math.cos(a) * 8} y1={y + Math.sin(a) * 8} x2={x + Math.cos(a) * 26} y2={y + Math.sin(a) * 26} />;
          })}
        </g>
      ))}
    </svg>
  );
}

function SpiltPint() {
  // a pint on its side, mouth to the right, emptying into a puddle
  return (
    <svg viewBox="0 0 220 124" className="art-svg">
      <g className="art-puddle"><ellipse cx="176" cy="116" rx="40" ry="6.5" className="art-puddle-b" /><ellipse cx="166" cy="115" rx="18" ry="3" className="art-puddle-f" /></g>
      <path d="M152 108 C160 110, 162 114, 168 115" className="art-spill" />
      <g className="art-tip">
        <path d="M78 96 L150 86 L150 118 L78 112 Z" className="art-pint-glass" />
        <path d="M78 106 L150 104 L150 118 L78 112 Z" className="art-pint-dark" />
        <path d="M144 104 L150 104 L150 118 L144 117.5 Z" className="art-pint-head" />
        <path d="M78 96 L150 86 L150 118 L78 112 Z" className="art-glass-line" />
        <line x1="84" x2="84" y1="96" y2="111" className="art-glass-base" />
      </g>
      {[[198, 100, 0], [208, 106, 1], [188, 96, 2]].map(([x, y, d], i) => <circle key={i} cx={x} cy={y} r="2.4" className="art-drip" style={V({ "--d": d })} />)}
    </svg>
  );
}

function Newspaper() {
  return (
    <svg viewBox="0 0 220 124" className="art-svg">
      <g className="art-paper-spin">
        <rect x="64" y="12" width="92" height="104" rx="3" className="art-paper" />
        <rect x="72" y="20" width="76" height="10" rx="2" className="art-np-mast" />
        <rect x="72" y="36" width="76" height="6" rx="2" className="art-np-ln b" />
        <rect x="72" y="46" width="60" height="6" rx="2" className="art-np-ln b" />
        <rect x="72" y="60" width="34" height="34" rx="2" className="art-np-pic" />
        {[60, 68, 76, 84, 92].map((y) => <rect key={y} x="112" y={y} width="36" height="3.5" rx="1.5" className="art-np-ln" />)}
        {[100, 106].map((y) => <rect key={y} x="72" y={y} width="76" height="3.5" rx="1.5" className="art-np-ln" />)}
      </g>
    </svg>
  );
}

function Camera() {
  return (
    <svg viewBox="0 0 220 110" className="art-svg">
      <polygon points="150,10 156,24 170,26 158,34 162,48 150,40 138,48 142,34 130,26 144,24" className="art-flash" />
      <g className="art-cam">
        <rect x="66" y="34" width="88" height="62" rx="10" className="art-cam-body" />
        <rect x="80" y="26" width="26" height="12" rx="3" className="art-cam-body" />
        <circle cx="110" cy="65" r="21" className="art-cam-lens" />
        <circle cx="110" cy="65" r="12" className="art-cam-glass" />
        <circle cx="104" cy="59" r="4" className="art-cam-shine" />
      </g>
    </svg>
  );
}

function Scales({ up }) {
  return (
    <svg viewBox="0 0 220 124" className="art-svg">
      <path d="M110 30 V112 M86 116 H134" className="art-scale-post" />
      <g className="art-beam" style={V({ "--a": up ? -9 : 9 })}>
        <line x1="50" x2="170" y1="30" y2="30" className="art-scale-post" />
        <g><line x1="50" x2="36" y1="30" y2="70" className="art-chain" /><line x1="50" x2="64" y1="30" y2="70" className="art-chain" /><path d="M30 70 H70 Q50 86 30 70 Z" className="art-pan" /><text x="50" y="100" textAnchor="middle" className="art-end-l">THEN</text></g>
        <g><line x1="170" x2="156" y1="30" y2="70" className="art-chain" /><line x1="170" x2="184" y1="30" y2="70" className="art-chain" /><path d="M150 70 H190 Q170 86 150 70 Z" className="art-pan" /><text x="170" y="100" textAnchor="middle" className="art-end-l">NOW</text></g>
      </g>
      <circle cx="110" cy="30" r="5" className="art-scale-hub" />
    </svg>
  );
}

function Medal() {
  return (
    <svg viewBox="0 0 220 124" className="art-svg">
      <g className="art-medal">
        <path d="M92 0 L110 44 L128 0 Z" className="art-ribbon a" />
        <path d="M100 0 L110 30 L120 0 Z" className="art-ribbon b" />
        <circle cx="110" cy="74" r="32" className="art-medal-o" />
        <circle cx="110" cy="74" r="24" className="art-medal-i" />
        <path d="M110 58 l4.7 9.6 10.6 1.5 -7.7 7.5 1.8 10.5 -9.4 -5 -9.4 5 1.8 -10.5 -7.7 -7.5 10.6 -1.5 Z" className="art-medal-star" />
      </g>
    </svg>
  );
}

function Scarf() {
  const n = 14;
  return (
    <svg viewBox="0 0 240 90" className="art-svg">
      {Array.from({ length: n }).map((_, i) => (
        <g key={i} className="art-scarf-seg" style={V({ "--d": i })}>
          <rect x={20 + i * 14.3} y="26" width="14.6" height="34" className={i % 2 ? "art-scarf-w" : "art-scarf-b"} />
          {(i === 0 || i === n - 1) && [0, 1, 2, 3].map((k) => <line key={k} x1={(i === 0 ? 20 : 20 + (i + 1) * 14.3) + (i === 0 ? -1 : 1)} x2={(i === 0 ? 10 : 30 + (i + 1) * 14.3) + (i === 0 ? -1 : 1) - (i === 0 ? 0 : 10)} y1={30 + k * 9} y2={32 + k * 9} className="art-fringe" />)}
        </g>
      ))}
    </svg>
  );
}

const ART = {
  intro: () => <Floodlight />,
  record: (s) => <Tickets n={s.games} />,
  homeaway: () => <BusToBridge />,
  goals: () => <GoalNet />,
  worst: () => <StormCloud />,
  spend: () => <CoinStacks />,
  pub: (s) => <PubSign name={s.name} />,
  prices: (s) => <Receipt s={s} />,
  lucky: () => <Horseshoe />,
  ground: () => <TapPour />,
  calls: () => <CrystalBall />,
  turned: () => <TurnAround />,
  tickets: () => <Turnstile />,
  company: (s) => <Company solo={s.solo > s.withO} />,
  bestday: () => <Fireworks />,
  cheeky: () => <SpiltPint />,
  headlines: () => <Newspaper />,
  photos: () => <Camera />,
  vslast: (s) => <Scales up={(s.rows.find((r) => r[0] === "Pints") || s.rows[0])[2] >= (s.rows.find((r) => r[0] === "Pints") || s.rows[0])[1]} />,
  persona: () => <Medal />,
  outro: () => <Scarf />,
};
const SMALL = { headlines: 1, photos: 1, prices: 0, outro: 1, vslast: 1, company: 0 };

export function SlideArt({ id, s }) {
  const A = ART[id];
  if (!A) return null;
  return <div className={`art art-${id} ${SMALL[id] ? "sm" : ""}`} aria-hidden>{A(s)}</div>;
}

// ---------- ambient layers behind a slide ----------
const BUBBLES = Array.from({ length: 16 }).map((_, i) => ({ x: (i * 53) % 100, s: 6 + ((i * 7) % 12), d: (i * 0.73) % 6, t: 5 + ((i * 3) % 5) }));
const rnd = (n) => { const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
const CONFETTI = Array.from({ length: 26 }).map((_, i) => ({ x: rnd(i) * 100, y: 2 + rnd(i + 100) * 26, r: (i * 67) % 360, d: (i * 0.19) % 2.4, c: i % 4, w: 6 + (i % 3) * 3 }));
const MATS = Array.from({ length: 7 }).map((_, i) => ({ x: (i * 37 + 8) % 92, y: (i * 23 + 12) % 86, s: 40 + (i % 3) * 18, d: i * 1.3 }));

export function Ambient({ id }) {
  if (["pints", "months", "beerleague"].includes(id)) {
    return <div className="amb amb-bubbles" aria-hidden>{BUBBLES.map((b, i) => <i key={i} style={V({ left: `${b.x}%`, width: b.s, height: b.s, "--d": b.d, "--t": `${b.t}s` })} />)}</div>;
  }
  if (["badges", "outro", "persona"].includes(id)) {
    return <div className="amb amb-confetti" aria-hidden>{CONFETTI.map((c, i) => <i key={i} className={`c${c.c}`} style={V({ left: `${c.x}%`, top: `${c.y}%`, width: c.w, "--r": `${c.r}deg`, "--d": c.d })} />)}</div>;
  }
  if (id === "publeague") {
    return <div className="amb amb-mats" aria-hidden>{MATS.map((m, i) => <i key={i} style={V({ left: `${m.x}%`, top: `${m.y}%`, width: m.s, height: m.s, "--d": m.d })} />)}</div>;
  }
  if (id === "intro") return <div className="amb amb-stands" aria-hidden><svg viewBox="0 0 400 120" preserveAspectRatio="none"><path d="M0 120 V70 L60 56 V40 L120 30 V52 L200 44 L280 52 V30 L340 40 V56 L400 70 V120 Z" /></svg></div>;
  if (id === "photos") return <div className="amb amb-flash" aria-hidden />;
  return null;
}
