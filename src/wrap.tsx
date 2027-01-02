import React, { useEffect, useRef, useState } from "react";
import { X, Share2, Pause, RotateCcw, Download } from "lucide-react";
import { toBlob, getFontEmbedCSS } from "html-to-image";
import { SlideArt, Ambient } from "./wrap-art";
import "./wrap.css";

/* ============================================================
   WRAPS — a story-style run of slides built from buildWrap().
   Every slide renders two ways: live (animated) and "still" (the
   final frame), which is what gets turned into a 1080×1920 image
   for sharing.
   ============================================================ */

const SLIDE_MS = 6500;
const LONG = { publeague: 8000, beerleague: 8000, headlines: 8500, miles: 8000, badges: 8000, months: 7500, vslast: 7500, outro: 9000 };

function useCount(target, still, dur = 1300, delay = 350) {
  const [v, setV] = useState(still ? target : 0);
  useEffect(() => {
    if (still) { setV(target); return; }
    let raf; const start = performance.now() + delay;
    const step = (t) => {
      const k = Math.min(1, Math.max(0, (t - start) / dur));
      setV(target * (1 - Math.pow(1 - k, 3)));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [target, still]);
  return v;
}
function Num({ v, still, dec = 0, pre = "", suf = "", delay, dur }) {
  const x = useCount(Number(v) || 0, still, dur, delay);
  const shown = dec ? x.toFixed(dec) : Math.round(x).toLocaleString("en-GB");
  return <>{pre}{shown}{suf}</>;
}
const D = (n) => ({ "--d": n });   // stagger index for entry animations

function Brand({ wrap }) {
  return (
    <div className="wx-brand">
      <span className="wx-brand-mark">EOS</span>
      <span>Every Other Saturday · {wrap.label} Wrapped</span>
    </div>
  );
}
function Kicker({ children, d = 0 }) { return <div className="wx-kick wx-in" style={D(d)}>{children}</div>; }

/* ---------------- slides ---------------- */
const SLIDES = {
  intro: ({ art, s, wrap }) => (
    <div className="wx-c wx-center">{art}
      <div className="wx-beams" aria-hidden><i /><i /></div>
      <div className="wx-intro-year wx-in" style={D(0)}>{s.label}</div>
      <div className="wx-intro-word wx-in" style={D(1)}>Wrapped</div>
      <p className="wx-lede wx-in" style={D(3)}>
        {s.kind === "year" ? `Your year following the Blues.` : `Your season, from first whistle to last.`}<br />
        {s.games ? `${s.games} games${s.first ? `, ${s.first} to ${s.last}` : ""}.` : ""}
      </p>
      <div className="wx-tapnote wx-in" style={D(6)}>Tap to begin →</div>
    </div>
  ),

  record: ({ art, s, still }) => (
    <div className="wx-c">{art}
      <Kicker>You were there for</Kicker>
      <div className="wx-huge wx-in" style={D(1)}><Num v={s.games} still={still} /></div>
      <div className="wx-sub wx-in" style={D(2)}>games · {s.home} home · {s.away} away{s.wembley ? ` · ${s.wembley} at Wembley` : ""}{s.other ? ` · ${s.other} elsewhere` : ""}</div>
      <div className="wx-flips">
        {[["W", "Won", s.W], ["D", "Drew", s.D], ["L", "Lost", s.L]].map(([k, l, n], i) => (
          <div key={k} className={`wx-flip wx-flip-${k}`} style={D(3 + i)}>
            <b><Num v={n} still={still} delay={700 + i * 200} dur={700} /></b><span>{l}</span>
          </div>
        ))}
      </div>
      <div className="wx-foot wx-in" style={D(7)}>{s.winPct >= 60 ? `Won ${s.winPct}% of the games you saw. Lucky charm.` : s.winPct >= 40 ? `Won ${s.winPct}%. Not bad, not vintage.` : `Won ${s.winPct}%. You've earned a medal just for turning up.`}</div>
    </div>
  ),

  homeaway: ({ art, s }) => {
    const Row = ({ t, r, d }) => {
      const n = r.W + r.D + r.L || 1;
      return (
        <div className="wx-ha wx-in" style={D(d)}>
          <div className="wx-ha-h"><span>{t}</span><b>{r.W}W {r.D}D {r.L}L</b></div>
          <div className="wx-ha-bar">
            <i className="w" style={{ "--w": `${(r.W / n) * 100}%`, ...D(d + 1) }} />
            <i className="d" style={{ "--w": `${(r.D / n) * 100}%`, ...D(d + 1.5) }} />
            <i className="l" style={{ "--w": `${(r.L / n) * 100}%`, ...D(d + 2) }} />
          </div>
        </div>
      );
    };
    const hp = s.home.W / Math.max(1, s.home.W + s.home.D + s.home.L), ap = s.away.W / Math.max(1, s.away.W + s.away.D + s.away.L);
    return (
      <div className="wx-c">{art}
        <Kicker>Home and away</Kicker>
        <h2 className="wx-h wx-in" style={D(1)}>{hp > ap + 0.15 ? "Fortress Bridge." : ap > hp + 0.15 ? "Better on the road." : "Same team, any postcode."}</h2>
        <Row t="At the Bridge" r={s.home} d={2} />
        <Row t="Away & elsewhere" r={s.away} d={4} />
      </div>
    );
  },

  goals: ({ art, s, still }) => (
    <div className="wx-c">{art}
      <div className="wx-net" aria-hidden />
      <Kicker>Chelsea goals you saw</Kicker>
      <div className="wx-huge wx-in" style={D(1)}><Num v={s.gf} still={still} /></div>
      <div className="wx-sub wx-in" style={D(2)}>{s.perGame} a game · {s.ga} conceded</div>
      {s.best && (
        <div className="wx-card wx-in" style={D(4)}>
          <span className="wx-card-k">Best result</span>
          <b className="wx-score">{s.best.score}</b>
          <span>{s.best.opp} · {s.best.date}</span>
        </div>
      )}
      {s.mad && <div className="wx-foot wx-in" style={D(6)}>Maddest game: {s.mad.score} {s.mad.opp}. Your heart rate is still recovering.</div>}
    </div>
  ),

  worst: ({ art, s }) => (
    <div className="wx-c">{art}
      <Kicker>We don't talk about</Kicker>
      {s.worst && (
        <div className="wx-card dark wx-in" style={D(1)}>
          <span className="wx-card-k">The worst one</span>
          <b className="wx-score">{s.worst.score}</b>
          <span>{s.worst.opp} · {s.worst.date}</span>
        </div>
      )}
      {s.bogey && (
        <div className="wx-in" style={D(3)}>
          <div className="wx-kick" style={{ marginTop: 26 }}>Bogey team</div>
          <h2 className="wx-h">{s.bogey.name}</h2>
          <p className="wx-lede">{s.bogey.once ? `Beat us when you were there. Noted. Grudge filed.` : `Beat us ${s.bogey.n} times in front of you. It's personal now.`}</p>
        </div>
      )}
    </div>
  ),

  pints: ({ art, s, still }) => (
    <div className="wx-c wx-pints">
      <Kicker>Pints logged</Kicker>
      <div className="wx-pint-row">
        <PintGlass still={still} />
        <div>
          <div className="wx-huge wx-in" style={D(1)}><Num v={s.pints} still={still} dur={1800} /></div>
          <div className="wx-sub wx-in" style={D(2)}>pints{s.perGame ? ` · ${s.perGame} a matchday` : ""}</div>
        </div>
      </div>
      {s.usual && (
        <div className="wx-card wx-in" style={D(4)}>
          <span className="wx-card-k">Your usual</span>
          <b className="wx-big">{s.usualQ} × {s.usual}</b>
          <span>{s.usualPct}% of everything you drank{s.usualPct >= 70 ? ". Loyalty they can't buy." : "."}</span>
        </div>
      )}
      {s.perGoal && <div className="wx-foot wx-in" style={D(6)}>That's {s.perGoal} pints for every Chelsea goal you saw.</div>}
    </div>
  ),

  months: ({ art, s }) => {
    const max = Math.max(1, ...s.months.map((m) => m.q));
    return (
      <div className="wx-c">{art}
        <Kicker>Pints by month</Kicker>
        <h2 className="wx-h wx-in" style={D(1)}>{s.top ? `${s.top} was a big one.` : "Steady as she goes."}</h2>
        <div className="wx-bars">
          {s.months.map((m, i) => (
            <div key={i} className={`wx-bar ${m.q === s.topQ ? "top" : ""}`}>
              <b className="wx-in" style={D(3 + i * 0.4)}>{m.q || ""}</b>
              <i style={{ "--h": `${(m.q / max) * 100}%`, ...D(2 + i * 0.4) }} />
              <span>{m.l}</span>
            </div>
          ))}
        </div>
      </div>
    );
  },

  spend: ({ art, s, still }) => (
    <div className="wx-c">{art}
      <Kicker>Spent on pints</Kicker>
      <div className="wx-huge wx-in" style={D(1)}><Num v={s.spend} still={still} pre="£" dur={1600} /></div>
      <div className="wx-sub wx-in" style={D(2)}>about £{s.perGame} a matchday</div>
      {s.thing && <div className="wx-card wx-in" style={D(4)}><span className="wx-card-k">Or, put another way</span><b className="wx-big">{s.thing.x} {s.thing.n}</b></div>}
      {s.groundSpend > 0 && <div className="wx-foot wx-in" style={D(6)}>£{s.groundSpend} of it inside grounds. Concourse prices: a crime with no victim but you.</div>}
    </div>
  ),

  pub: ({ art, s, still }) => (
    <div className="wx-c">{art}
      <Kicker>Your top pub</Kicker>
      <h2 className="wx-pubname wx-in" style={D(1)}>{s.name}</h2>
      <div className="wx-stats2">
        <div className="wx-in" style={D(3)}><b><Num v={s.visits} still={still} delay={600} /></b><span>visits</span></div>
        <div className="wx-in" style={D(4)}><b><Num v={s.pints} still={still} delay={700} /></b><span>pints there</span></div>
      </div>
      <div className="wx-foot wx-in" style={D(6)}>{s.visits >= 5 ? "They know your order before you reach the bar." : "A solid local in the making."} One of {s.pubs} pubs you drank in.</div>
    </div>
  ),

  publeague: ({ art, s }) => <League title="The pub league" sub="Visits · pints" rows={s.rows.map((r) => [r.name, `${r.v} · ${r.q}`])} />,
  beerleague: ({ art, s }) => <League title="The pint league" sub={`${s.kinds} different pints`} rows={s.rows.map((r) => [r.name, `${r.q}`])} />,

  prices: ({ art, s }) => (
    <div className="wx-c">{art}
      <Kicker>The bar bill extremes</Kicker>
      {s.cheap && <div className="wx-card good wx-in" style={D(1)}><span className="wx-card-k">Cheapest pint</span><b className="wx-big">£{s.cheap.price.toFixed(2)}</b><span>{s.cheap.beer} · {s.cheap.pub}</span></div>}
      {s.dear && <div className="wx-card bad wx-in" style={D(3)}><span className="wx-card-k">Daylight robbery</span><b className="wx-big">£{s.dear.price.toFixed(2)}</b><span>{s.dear.beer} · {s.dear.pub}</span></div>}
      {s.session && <div className="wx-foot wx-in" style={D(5)}>Biggest session: {s.session.q} pints {s.session.opp} ({s.session.score}{s.session.result === "L" ? ", which explains a lot" : ""}).</div>}
    </div>
  ),

  lucky: ({ art, s }) => (
    <div className="wx-c">{art}
      <Kicker>Lucky charms</Kicker>
      <h2 className="wx-h wx-in" style={D(1)}>Superstition, backed by data.</h2>
      {s.pub && <div className="wx-card wx-in" style={D(2)}><span className="wx-card-k">Start the day here</span><b className="wx-big">{s.pub.name}</b><span>Won {s.pub.w} of {s.pub.n} when it was your first stop</span></div>}
      {s.beer && <div className="wx-card wx-in" style={D(4)}><span className="wx-card-k">Lucky pint</span><b className="wx-big">{s.beer.name}</b><span>Won {s.beer.w} of {s.beer.n} games you had one</span></div>}
    </div>
  ),

  ground: ({ art, s, still }) => (
    <div className="wx-c">{art}
      <Kicker>Inside the ground</Kicker>
      <div className="wx-huge wx-in" style={D(1)}><Num v={s.gPints} still={still} /></div>
      <div className="wx-sub wx-in" style={D(2)}>pints on the concourse</div>
      <div className="wx-card wx-in" style={D(4)}>
        <span className="wx-card-k">{s.every ? "Every. Single. Game." : "Longest run"}</span>
        <b className="wx-big">{s.run} games in a row</b>
        <span>{s.every ? `A pint inside at all ${s.games} games you went to.` : `with a pint inside the ground`}</span>
      </div>
      {s.bridgeTab > 0 && <div className="wx-foot wx-in" style={D(6)}>Your Bridge bar tab: £{s.bridgeTab}. Worth every penny. Probably.</div>}
    </div>
  ),

  miles: ({ art, s, still }) => <MilesMap s={s} still={still} />,

  calls: ({ art, s, still }) => (
    <div className="wx-c">{art}
      <Kicker>Your predictions</Kicker>
      <div className="wx-huge wx-in" style={D(1)}><Num v={s.pct} still={still} suf="%" /></div>
      <div className="wx-sub wx-in" style={D(2)}>results called · {s.called} of {s.n}{s.spot ? ` · ${s.spot} spot on` : ""}</div>
      <div className="wx-card wx-in" style={D(4)}>
        <span className="wx-card-k">Forecasting alter ego</span>
        <b className="wx-big">{s.ego}</b>
        <span>{s.egoLine}</span>
      </div>
      <div className="wx-foot wx-in" style={D(6)}>You predicted we'd score {s.avgP} a game. We scored {s.avgA}.</div>
    </div>
  ),

  turned: ({ art, s }) => (
    <div className="wx-c">{art}
      <Kicker>Turned us around</Kicker>
      <h2 className="wx-h wx-in" style={D(1)}>{s.n} time{s.n === 1 ? "" : "s"} they made us attack the Matthew Harding first.</h2>
      <div className="wx-flips">
        {[["W", "Won", s.W], ["D", "Drew", s.D], ["L", "Lost", s.L]].map(([k, l, n], i) => (
          <div key={k} className={`wx-flip wx-flip-${k}`} style={D(3 + i)}><b>{n}</b><span>{l}</span></div>
        ))}
      </div>
      <div className="wx-foot wx-in" style={D(7)}>{s.teams.join(", ")}. {s.W > s.L ? "Didn't work, did it." : "Dark arts. It worked."}</div>
    </div>
  ),

  tickets: ({ art, s, still }) => (
    <div className="wx-c">{art}
      <Kicker>Tickets & loyalty</Kicker>
      <div className="wx-huge wx-in" style={D(1)}><Num v={s.lpEarned} still={still} /></div>
      <div className="wx-sub wx-in" style={D(2)}>loyalty points earned · {s.lpTotal} in the bank</div>
      {s.batch1.length > 0 && <div className="wx-card wx-in" style={D(4)}><span className="wx-card-k">Batch 1</span><b className="wx-big">{s.batch1.length} loyalty sale{s.batch1.length === 1 ? "" : "s"}</b><span>{s.batch1.join(", ")}</span></div>}
      <div className="wx-foot wx-in" style={D(6)}>Seat used {s.seat} times{s.transfers ? ` · ${s.transfers} of ${s.limit} transfers used` : ""}.</div>
    </div>
  ),

  company: ({ art, s }) => (
    <div className="wx-c">{art}
      <Kicker>Who you went with</Kicker>
      <div className="wx-stats2">
        <div className="wx-in" style={D(1)}><b>{s.solo}</b><span>solo days</span></div>
        <div className="wx-in" style={D(2)}><b>{s.withO}</b><span>with company</span></div>
      </div>
      {s.top && <div className="wx-card wx-in" style={D(4)}><span className="wx-card-k">Top drinking buddy</span><b className="wx-big">{s.top.name}</b><span>{s.top.n} matchday{s.top.n === 1 ? "" : "s"} together</span></div>}
      <div className="wx-foot wx-in" style={D(6)}>{s.solo > s.withO ? "Lone wolf energy. Nobody to slow you down at the bar." : "Never walk alone. Wrong club, right idea."}</div>
    </div>
  ),

  bestday: ({ art, s }) => (
    <div className="wx-c">{art}
      <Kicker>Your best day</Kicker>
      <div className="wx-rating wx-in" style={D(1)}>{s.rating}<span>/10</span></div>
      {s.title && <h2 className="wx-h wx-quote wx-in" style={D(2)}>“{s.title}”</h2>}
      <div className="wx-sub wx-in" style={D(3)}>{s.opp} · {s.date}{s.score ? ` · ${s.score}` : ""}{s.pints ? ` · ${s.pints} pints` : ""}</div>
    </div>
  ),

  cheeky: ({ art, s }) => (
    <div className="wx-c">{art}
      <Kicker>And the low points</Kicker>
      {s.worst && <div className="wx-card dark wx-in" style={D(1)}><span className="wx-card-k">Worst day out</span><b className="wx-big">{s.worst.rating}/10 {s.worst.opp}</b><span>{s.worst.spend ? `£${s.worst.spend} on ${s.worst.pints} pints to watch that. ` : ""}Character building.</span></div>}
      {s.missed && <div className="wx-card wx-in" style={D(3)}><span className="wx-card-k">The one that got away</span><b className="wx-big">{s.missed.score} {s.missed.opp}</b><span>You weren't there. Obviously.</span></div>}
    </div>
  ),

  headlines: ({ art, s }) => (
    <div className="wx-c">{art}
      <Kicker>The season in headlines</Kicker>
      <div className="wx-heads">
        {s.rows.map((r, i) => (
          <div key={i} className="wx-headline wx-in" style={D(1 + i)}>
            <b>“{r.title}”</b><span>{r.opp} · {r.rating}/10</span>
          </div>
        ))}
      </div>
    </div>
  ),

  photos: ({ art, s }) => (
    <div className="wx-c">{art}
      <Kicker>The camera roll</Kicker>
      <div className={`wx-photos n${Math.min(6, s.pics.length)}`}>
        {s.pics.map((src, i) => <img key={i} src={src} alt="" className="wx-in" style={{ ...D(1 + i * 0.6), "--r": `${((i * 37) % 9) - 4}deg` }} />)}
      </div>
      <div className="wx-foot wx-in" style={D(5)}>{s.n} photo{s.n === 1 ? "" : "s"} saved.</div>
    </div>
  ),

  badges: ({ art, s, Badge }) => (
    <div className="wx-c">{art}
      <Kicker>Badges earned</Kicker>
      <h2 className="wx-h wx-in" style={D(1)}>{s.earned.length} of {s.total}{s.soFar ? ` so far in ${s.season}` : ""}</h2>
      <div className="wx-badges">
        {s.earned.slice(0, 30).map((m, i) => <span key={m.k} className="wx-pop" style={D(2 + i * 0.12)}><Badge m={m} size={40} /></span>)}
      </div>
      {s.earned.length > 30 && <div className="wx-foot">+{s.earned.length - 30} more</div>}
    </div>
  ),

  vslast: ({ art, s }) => (
    <div className="wx-c">{art}
      <Kicker>Versus {s.prev}</Kicker>
      <div className="wx-vs">
        {s.rows.map(([l, a, b], i) => (
          <div key={l} className="wx-vs-row wx-in" style={D(1 + i)}>
            <span>{l}</span><i>{a}</i><b className={b > a ? "up" : b < a ? "down" : ""}>{b}{b > a ? " ▲" : b < a ? " ▼" : ""}</b>
          </div>
        ))}
      </div>
    </div>
  ),

  persona: ({ art, s }) => (
    <div className="wx-c wx-center">{art}
      <div className="wx-shine" aria-hidden />
      <Kicker>Your matchday persona</Kicker>
      <h2 className="wx-persona wx-in" style={D(1)}>{s.name}</h2>
      <p className="wx-lede wx-in" style={D(3)}>{s.line}</p>
      {s.also.length > 0 && <div className="wx-also wx-in" style={D(5)}>With a side of {s.also.join(" and ")}.</div>}
    </div>
  ),

  outro: ({ art, s }) => (
    <div className="wx-c">{art}
      <Kicker>{s.label} in a nutshell</Kicker>
      <div className="wx-grid">
        {[["Games", s.games], ["Record", `${s.W}-${s.D}-${s.L}`], ["Goals seen", s.gf], ["Pints", s.pints], ["Pubs", s.pubs], s.miles ? ["Away miles", s.miles.toLocaleString("en-GB")] : null].filter(Boolean).map(([l, v], i) => (
          <div key={l} className="wx-in" style={D(1 + i * 0.6)}><b>{v}</b><span>{l}</span></div>
        ))}
      </div>
      {s.persona && <div className="wx-card wx-in" style={D(5)}><span className="wx-card-k">Persona</span><b className="wx-big">{s.persona}</b></div>}
      <div className="wx-foot wx-in" style={D(7)}>Same again {s.kind === "year" ? "this year" : "next season"}?</div>
    </div>
  ),
};

function League({ title, sub, rows }) {
  return (
    <div className="wx-c">
      <Kicker>{title}</Kicker>
      <div className="wx-sub wx-in" style={D(0.5)}>{sub}</div>
      <ol className="wx-league">
        {rows.map(([n, v], i) => (
          <li key={i} className="wx-in" style={D(1 + i * 0.7)}><i>{i + 1}</i><span>{n}</span><b>{v}</b></li>
        ))}
      </ol>
    </div>
  );
}

function PintGlass({ still }) {
  return (
    <svg className={`wx-glass ${still ? "still" : ""}`} viewBox="0 0 90 140" aria-hidden>
      <defs>
        <clipPath id="wrGlassClip"><path d="M10 6 L80 6 L72 132 Q71 136 66 136 L24 136 Q19 136 18 132 Z" /></clipPath>
        <linearGradient id="wrStout" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#2a1a12" /><stop offset="1" stopColor="#0c0705" /></linearGradient>
      </defs>
      <g clipPath="url(#wrGlassClip)">
        <g className="wx-glass-fill">
          <rect x="0" y="30" width="90" height="120" fill="url(#wrStout)" />
          <rect x="0" y="18" width="90" height="14" fill="#f1e2c4" />
          <circle className="wx-bub b1" cx="30" cy="120" r="1.6" /><circle className="wx-bub b2" cx="48" cy="126" r="1.2" /><circle className="wx-bub b3" cx="60" cy="118" r="1.5" />
        </g>
      </g>
      <path d="M10 6 L80 6 L72 132 Q71 136 66 136 L24 136 Q19 136 18 132 Z" fill="none" stroke="rgba(255,255,255,.55)" strokeWidth="2.5" />
    </svg>
  );
}

// a rough outline of England & Wales (lat, lon), just enough to give the routes a shape
const COAST = [[51.45, 1.45], [51.12, 1.38], [50.92, 0.97], [50.74, 0.25], [50.78, -0.78], [50.72, -1.4], [50.7, -1.95], [50.58, -2.45], [50.65, -3.4], [50.22, -3.65], [50.34, -4.2], [50.04, -5.15], [50.06, -5.7], [50.5, -5.05], [51.02, -4.3], [51.2, -3.5], [51.36, -2.98], [51.6, -2.62], [51.48, -3.18], [51.6, -3.92], [51.68, -5.1], [52.05, -5.05], [52.42, -4.08], [52.8, -4.72], [53.32, -4.6], [53.3, -3.45], [53.4, -3.05], [53.78, -3.05], [54.1, -3.22], [54.45, -3.6], [54.92, -3.3], [55.25, -3.4], [55.25, -1.58], [55.0, -1.42], [54.62, -1.15], [54.3, -0.42], [54.12, -0.1], [53.62, 0.15], [53.18, 0.35], [52.95, 0.55], [52.94, 1.3], [52.6, 1.74], [52.1, 1.6], [51.8, 1.17], [51.52, 0.62]];

function MilesMap({ s, still }) {
  // a rough projection of England & Wales, centred so London sits low-right
  const W = 280, H = 318, lon0 = -5.9, lon1 = 1.9, lat0 = 49.9, lat1 = 55.25;
  const px = (lon) => ((lon - lon0) / (lon1 - lon0)) * W;
  const py = (lat) => ((lat1 - lat) / (lat1 - lat0)) * H;
  const home = [px(-0.191), py(51.4817)];
  const far = s.grounds.filter((g) => g.mi >= 25);
  const near = s.grounds.length - far.length;
  return (
    <div className="wx-c">
      <Kicker>Away days</Kicker>
      <div className="wx-huge wx-in" style={D(1)}><Num v={s.miles} still={still} dur={1800} /></div>
      <div className="wx-sub wx-in" style={D(2)}>miles there and back, as the crow flies · {s.trips} trip{s.trips === 1 ? "" : "s"}</div>
      <svg className="wx-map" viewBox={`-10 -10 ${W + 20} ${H + 20}`} aria-hidden>
        <path d={COAST.map(([la, lo], k) => `${k ? "L" : "M"}${px(lo).toFixed(1)} ${py(la).toFixed(1)}`).join(" ") + " Z"} className="wx-coast" />
        {far.map((g, i) => {
          const x = px(g.lon), y = py(g.lat);
          const len = Math.hypot(x - home[0], y - home[1]);
          return (
            <g key={g.name} style={D(3 + i * 0.5)}>
              <line x1={home[0]} y1={home[1]} x2={x} y2={y} className="wx-route" style={{ "--len": len, ...D(3 + i * 0.5) }} />
              <circle cx={x} cy={y} r="4.5" className="wx-dot wx-pop" style={D(4 + i * 0.5)} />
              {g.name === s.far.name && <circle cx={home[0]} cy={home[1]} r="4" className="wx-trav" style={{ "--dx": `${x - home[0]}px`, "--dy": `${y - home[1]}px` }} />}
              <text x={x + (x > W * 0.6 ? -7 : 7)} y={y + 4} textAnchor={x > W * 0.6 ? "end" : "start"} className="wx-map-l wx-in" style={D(4.5 + i * 0.5)}>{g.opp}</text>
            </g>
          );
        })}
        <circle cx={home[0]} cy={home[1]} r="13" className="wx-home-glow" />
        <circle cx={home[0]} cy={home[1]} r="5.5" className="wx-home" />
      </svg>
      <div className="wx-foot wx-in" style={D(6)}>Furthest: {s.far.opp}, {s.far.mi} miles each way.{near ? ` Plus ${near} London away${near === 1 ? "" : "s"}.` : ""}</div>
    </div>
  );
}

const THEME = {
  intro: "night", record: "royal", homeaway: "royal", goals: "pitch", worst: "storm", pints: "stout", months: "stout", spend: "money",
  pub: "amber", publeague: "amber", beerleague: "stout", prices: "money", lucky: "pitch", ground: "royal", miles: "night", calls: "violet",
  turned: "storm", tickets: "royal", company: "amber", bestday: "gold", cheeky: "storm", headlines: "violet", photos: "night", badges: "night",
  vslast: "royal", persona: "gold", outro: "night",
};

function Slide({ s, wrap, still, Badge, className = "" }) {
  const Comp = SLIDES[s.id];
  if (!Comp) return null;
  return (
    <div className={`wx-slide th-${THEME[s.id] || "night"} ${still ? "still" : ""} ${className}`}>
      <div className="wx-bg" aria-hidden />
      <Ambient id={s.id} />
      <Comp s={s} wrap={wrap} still={still} Badge={Badge} art={<SlideArt id={s.id} s={s} />} />
      <Brand wrap={wrap} />
    </div>
  );
}

/* ---------------- sharing ---------------- */
let fontCSS = null;
const isSafari = typeof navigator !== "undefined" && /Safari/.test(navigator.userAgent) && !/Chrome|CriOS|Android/.test(navigator.userAgent);
async function slideToBlob(node) {
  if (!node) return null;
  if (fontCSS == null) { try { fontCSS = await getFontEmbedCSS(node); } catch (e) { fontCSS = ""; } }
  const opts = { pixelRatio: 3, width: 360, height: 640, fontEmbedCSS: fontCSS || undefined, cacheBust: false, backgroundColor: "#071027" };
  if (isSafari) { try { await toBlob(node, opts); } catch (e) {} }   // Safari draws fonts/images properly on the second pass
  return toBlob(node, opts);
}

/* ---------------- the player ---------------- */
export function WrapPlayer({ wrap, onClose, Badge }) {
  const n = wrap.slides.length;
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState(null);
  const [dir, setDir] = useState(1);
  const [paused, setPaused] = useState(false);
  const [busy, setBusy] = useState(false);
  const [fallback, setFallback] = useState(null);
  const [run, setRun] = useState(0);              // bumps to restart the current bar
  const hold = useRef({ t: 0, timer: null, held: false });
  const shotRef = useRef(null);
  const cache = useRef({});

  const go = (to) => {
    if (to < 0) { setRun((r) => r + 1); return; }
    if (to >= n) return;
    setPrev(i); setDir(to > i ? 1 : -1); setI(to); setRun((r) => r + 1);
  };
  useEffect(() => { if (prev == null) return; const t = setTimeout(() => setPrev(null), 520); return () => clearTimeout(t); }, [prev, i]);
  useEffect(() => {
    const onKey = (e) => { if (e.key === "ArrowRight" || e.key === " ") go(i + 1); else if (e.key === "ArrowLeft") go(i - 1); else if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  });
  // render each slide's share image in the background, so Share opens instantly
  useEffect(() => {
    if (cache.current[i]) return;
    let gone = false;
    const t = setTimeout(async () => {
      try { const b = await slideToBlob(shotRef.current); if (!gone && b) cache.current[i] = b; } catch (e) {}
    }, 900);
    return () => { gone = true; clearTimeout(t); };
  }, [i]);

  const down = (e) => {
    if (e.target.closest(".wx-ui")) return;
    hold.current = { t: Date.now(), held: false, timer: setTimeout(() => { hold.current.held = true; setPaused(true); }, 230) };
  };
  const up = (e) => {
    if (e.target.closest(".wx-ui")) return;
    clearTimeout(hold.current.timer);
    if (hold.current.held) { setPaused(false); return; }
    const x = e.clientX / window.innerWidth;
    go(x < 0.3 ? i - 1 : i + 1);
  };

  const share = async () => {
    setPaused(true); setBusy(true);
    try {
      let blob = cache.current[i] || (await slideToBlob(shotRef.current));
      cache.current[i] = blob;
      if (!blob) throw new Error("no image");
      const file = new File([blob], `eos-${wrap.key}-${wrap.slides[i].id}.png`, { type: "image/png" });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        try { await navigator.share({ files: [file], title: wrap.title }); }
        catch (e) { if (e && e.name !== "AbortError") setFallback(URL.createObjectURL(blob)); }
      } else setFallback(URL.createObjectURL(blob));
    } catch (e) { /* nothing to share */ }
    setBusy(false);
  };

  const s = wrap.slides[i];
  const dur = LONG[s.id] || SLIDE_MS;
  const frozen = paused || busy || !!fallback;
  return (
    <div className="wx-root" role="dialog" aria-label={wrap.title} onPointerDown={down} onPointerUp={up} onPointerCancel={() => { clearTimeout(hold.current.timer); setPaused(false); }}>
      <div className="wx-stage">
        {prev != null && wrap.slides[prev] && <Slide key={`p${prev}`} s={wrap.slides[prev]} wrap={wrap} Badge={Badge} still className={`leave ${dir > 0 ? "fwd" : "back"}`} />}
        <Slide key={`c${i}`} s={s} wrap={wrap} Badge={Badge} className={`enter ${dir > 0 ? "fwd" : "back"} ${frozen ? "frozen" : ""}`} />
      </div>
      <div className="wx-bars-top wx-ui" aria-hidden>
        {wrap.slides.map((_, k) => (
          <span key={k} className="wx-seg">
            <i key={k === i ? `r${run}` : "x"} className={k < i ? "full" : k === i ? "on" : ""}
              style={k === i ? { animationDuration: `${dur}ms`, animationPlayState: frozen ? "paused" : "running" } : undefined}
              onAnimationEnd={k === i ? () => go(i + 1) : undefined} />
          </span>
        ))}
      </div>
      <div className="wx-top wx-ui">
        <span className="wx-title">{wrap.title}</span>
        {paused && <Pause size={16} />}
        <button className="wx-icon" onClick={onClose} aria-label="Close"><X size={22} /></button>
      </div>
      <div className="wx-bottom wx-ui">
        {i === n - 1 && <button className="wx-btn ghost" onClick={() => { setPrev(null); setI(0); setRun((r) => r + 1); }}><RotateCcw size={16} /> Replay</button>}
        <button className="wx-btn" onClick={share} disabled={busy}><Share2 size={16} /> {busy ? "Getting it ready…" : "Share this slide"}</button>
      </div>
      {/* the still copy of this slide, off-screen, that becomes the share image */}
      <div className="wx-shot" aria-hidden><div ref={shotRef} className="wx-shot-in"><Slide key={`s${i}`} s={s} wrap={wrap} Badge={Badge} still /></div></div>
      {fallback && (
        <div className="wx-fallback wx-ui" onClick={() => { URL.revokeObjectURL(fallback); setFallback(null); setPaused(false); }}>
          <img src={fallback} alt="Slide to share" onClick={(e) => e.stopPropagation()} />
          <p>Press and hold the image to save or share it.</p>
          <a className="wx-btn" href={fallback} download={`eos-${wrap.key}-${s.id}.png`} onClick={(e) => e.stopPropagation()}><Download size={16} /> Download</a>
        </div>
      )}
    </div>
  );
}
