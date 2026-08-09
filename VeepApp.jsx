import React, { useState } from "react";

// ————————————————————————————————————————————————
// Veep · app shell mockup
// Phone frame + 5-slot bottom nav (Feed · Map · + · Memories · Profile).
// Representative screens in the neon system so the whole thing reads as an app.
// The Add-to-ring + Photo-battle previews plug into the Memories tab.
// ————————————————————————————————————————————————

const P = {
  ink: "#160C2E", ink2: "#1F1240", surface: "#271650", surface2: "#2E1A5C",
  line: "rgba(255,255,255,0.09)", text: "#F3EEFF", dim: "#A99FD1",
  pink: "#FF3D8B", cyan: "#2DE2E6", gold: "#FFC24B", violet: "#9B6BFF",
};

// 10 plan categories, each with an accent + icon
const CATS = {
  Disco: { c: P.pink, i: "🪩" }, Drinks: { c: P.cyan, i: "🍸" },
  "Eat Out": { c: P.gold, i: "🍜" }, Sports: { c: "#4ADE80", i: "⚽" },
  Outdoor: { c: "#5DCAA5", i: "🌄" }, Concert: { c: P.violet, i: "🎤" },
  "At Home": { c: "#F0997B", i: "🏠" }, Cinema: { c: "#85B7EB", i: "🎬" },
  Party: { c: P.pink, i: "🎉" }, Other: { c: P.dim, i: "✨" },
};

const FEED = [
  { id: 1, cat: "Disco", desc: "Neon Rooftop — bring your dancing shoes", host: "Mia", when: "Sat · 10pm", going: 8, img: "veep-feed-1" },
  { id: 2, cat: "Eat Out", desc: "Ramen crawl through downtown, 3 spots", host: "Leo", when: "Fri · 7pm", going: 5, img: "veep-feed-2" },
  { id: 3, cat: "Outdoor", desc: "Sunrise hike then coffee after", host: "Priya", when: "Sun · 6am", going: 4, img: "veep-feed-3" },
];

export default function VeepApp() {
  const [tab, setTab] = useState("feed");
  const [create, setCreate] = useState(false);

  return (
    <div style={{ minHeight: "100vh", background: "#0B0618", display: "flex", alignItems: "center", justifyContent: "center", padding: 20, fontFamily: "'Segoe UI', system-ui, -apple-system, sans-serif" }}>
      <style>{`
        @keyframes vpop{0%{transform:scale(.9);opacity:0}100%{transform:scale(1);opacity:1}}
        @keyframes sheet{from{transform:translateY(100%)}to{transform:translateY(0)}}
        @keyframes ping{0%{transform:scale(1);opacity:.7}100%{transform:scale(2.4);opacity:0}}
        .tap{cursor:pointer;-webkit-tap-highlight-color:transparent}
        .scr::-webkit-scrollbar{display:none}
      `}</style>

      {/* phone */}
      <div style={{ width: 390, height: 800, borderRadius: 46, padding: 11, background: "#000", boxShadow: "0 30px 80px rgba(0,0,0,.6), 0 0 0 2px #1c1330", position: "relative" }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 36, overflow: "hidden", position: "relative", background: `radial-gradient(120% 60% at 50% -8%, ${P.ink2}, ${P.ink})`, color: P.text, display: "flex", flexDirection: "column" }}>

          {/* notch */}
          <div style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: 128, height: 26, background: "#000", borderRadius: "0 0 16px 16px", zIndex: 30 }} />
          {/* status bar */}
          <div style={{ display: "flex", justifyContent: "space-between", padding: "12px 26px 4px", fontSize: 12, fontWeight: 700, color: P.text, zIndex: 20 }}>
            <span>9:41</span><span>Veep ● ▪ ▮</span>
          </div>

          {/* screen */}
          <div className="scr" style={{ flex: 1, overflowY: "auto", overflowX: "hidden" }}>
            {tab === "feed" && <Feed />}
            {tab === "map" && <MapScreen />}
            {tab === "memories" && <Memories />}
            {tab === "profile" && <Profile />}
          </div>

          {/* bottom nav */}
          <Nav tab={tab} setTab={setTab} onCreate={() => setCreate(true)} />

          {/* create sheet */}
          {create && <CreateSheet onClose={() => setCreate(false)} />}
        </div>
      </div>
    </div>
  );
}

// ————————————————————— Feed —————————————————————
function Feed() {
  const [rsvp, setRsvp] = useState({});
  const cats = Object.keys(CATS);
  return (
    <div style={{ padding: "6px 0 90px" }}>
      <div style={{ padding: "6px 20px 10px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ fontSize: 26, fontWeight: 800, letterSpacing: -0.5, background: `linear-gradient(90deg,${P.pink},${P.cyan})`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Veep</div>
          <div style={{ fontSize: 12, color: P.dim, marginTop: -2 }}>New York · Friends</div>
        </div>
        <div style={{ display: "flex", gap: 14, fontSize: 13, fontWeight: 700 }}>
          <span style={{ color: P.text, borderBottom: `2px solid ${P.pink}`, paddingBottom: 2 }}>Plans</span>
          <span style={{ color: P.dim }}>Discover</span>
          <span style={{ color: P.dim, position: "relative" }}>Alerts
            <span style={{ position: "absolute", top: -4, right: -8, width: 7, height: 7, borderRadius: "50%", background: P.pink }} />
          </span>
        </div>
      </div>

      {/* category filter */}
      <div style={{ display: "flex", gap: 8, overflowX: "auto", padding: "4px 20px 14px" }} className="scr">
        {cats.map((c, i) => (
          <div key={c} style={{ flexShrink: 0, display: "flex", alignItems: "center", gap: 5, padding: "6px 12px", borderRadius: 20, fontSize: 13, fontWeight: 600, border: `1px solid ${i === 0 ? CATS[c].c : P.line}`, background: i === 0 ? `${CATS[c].c}1c` : "transparent", color: i === 0 ? CATS[c].c : P.dim }}>
            <span style={{ fontSize: 13 }}>{CATS[c].i}</span>{c}
          </div>
        ))}
      </div>

      {/* cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: 16, padding: "0 20px" }}>
        {FEED.map((v) => {
          const cat = CATS[v.cat];
          const r = rsvp[v.id];
          return (
            <div key={v.id} style={{ borderRadius: 20, overflow: "hidden", background: P.surface, border: `1px solid ${P.line}`, animation: "vpop .3s ease both" }}>
              <div style={{ height: 150, backgroundImage: `url(https://picsum.photos/seed/${v.img}/600/360)`, backgroundSize: "cover", backgroundPosition: "center", position: "relative" }}>
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(22,12,46,.85), transparent 60%)" }} />
                <span style={{ position: "absolute", top: 12, left: 12, display: "flex", alignItems: "center", gap: 5, padding: "4px 10px", borderRadius: 20, fontSize: 12, fontWeight: 700, background: `${cat.c}`, color: P.ink }}>{cat.i} {v.cat}</span>
              </div>
              <div style={{ padding: "12px 14px 14px" }}>
                <div style={{ fontSize: 16, fontWeight: 700, lineHeight: 1.3 }}>{v.desc}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8, color: P.dim, fontSize: 13 }}>
                  <span style={{ width: 22, height: 22, borderRadius: "50%", background: `linear-gradient(135deg,${P.pink},${P.cyan})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 800, color: "#fff" }}>{v.host[0]}</span>
                  {v.host} · {v.when} · <span style={{ color: P.text }}>{v.going + (r === "Going" ? 1 : 0)} going</span>
                </div>
                <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                  {["Going", "Maybe", "Can't"].map((s) => (
                    <button key={s} onClick={() => setRsvp((p) => ({ ...p, [v.id]: p[v.id] === s ? null : s }))} className="tap"
                      style={{ flex: 1, padding: "9px 0", borderRadius: 11, fontSize: 13, fontWeight: 700, border: "none", cursor: "pointer",
                        background: r === s ? (s === "Going" ? `linear-gradient(90deg,${P.pink},${P.cyan})` : P.surface2) : "rgba(255,255,255,.05)",
                        color: r === s ? "#fff" : P.dim,
                        boxShadow: r === s && s === "Going" ? `0 4px 16px ${P.pink}55` : "none" }}>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ————————————————————— Map —————————————————————
function MapScreen() {
  const pins = [
    { x: 30, y: 28, c: P.pink, i: "🪩", live: true }, { x: 68, y: 22, c: P.cyan, i: "🍸", live: true },
    { x: 52, y: 52, c: P.gold, i: "🍜", live: false }, { x: 22, y: 64, c: P.violet, i: "🎤", live: false },
    { x: 78, y: 60, c: "#5DCAA5", i: "🌄", live: false },
  ];
  const memories = [{ x: 44, y: 38, s: "veep-mem-a" }, { x: 62, y: 70, s: "veep-mem-b" }];
  return (
    <div style={{ position: "relative", height: "100%", minHeight: 640 }}>
      {/* stylized map */}
      <div style={{ position: "absolute", inset: 0, background: `
        radial-gradient(circle at 30% 30%, ${P.violet}22, transparent 40%),
        radial-gradient(circle at 70% 60%, ${P.cyan}18, transparent 40%),
        repeating-linear-gradient(0deg, ${P.line} 0 1px, transparent 1px 46px),
        repeating-linear-gradient(90deg, ${P.line} 0 1px, transparent 1px 46px),
        ${P.ink}` }} />
      <div style={{ position: "absolute", top: 14, left: 20, right: 20, display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 5 }}>
        <div style={{ fontSize: 20, fontWeight: 800 }}>Map</div>
        <div style={{ display: "flex", gap: 8, fontSize: 11, color: P.dim }}>
          <span style={{ display: "flex", alignItems: "center", gap: 4 }}><span style={{ width: 8, height: 8, borderRadius: "50%", background: P.pink }} />plans</span>
          <span style={{ display: "flex", alignItems: "center", gap: 4 }}><span style={{ width: 8, height: 8, borderRadius: 3, background: P.gold }} />memories</span>
        </div>
      </div>

      {pins.map((p, i) => (
        <div key={i} style={{ position: "absolute", left: `${p.x}%`, top: `${p.y}%`, transform: "translate(-50%,-50%)", zIndex: 4 }}>
          {p.live && <span style={{ position: "absolute", inset: -6, borderRadius: "50%", border: `2px solid ${p.c}`, animation: "ping 1.8s ease-out infinite" }} />}
          <div style={{ width: 40, height: 40, borderRadius: "50% 50% 50% 4px", transform: "rotate(45deg)", background: p.c, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 4px 14px ${p.c}88` }}>
            <span style={{ transform: "rotate(-45deg)", fontSize: 17 }}>{p.i}</span>
          </div>
        </div>
      ))}
      {memories.map((m, i) => (
        <div key={i} style={{ position: "absolute", left: `${m.x}%`, top: `${m.y}%`, transform: "translate(-50%,-50%)", width: 34, height: 34, borderRadius: 9, backgroundImage: `url(https://picsum.photos/seed/${m.s}/120/120)`, backgroundSize: "cover", border: `2px solid ${P.gold}`, boxShadow: `0 3px 12px ${P.gold}66`, zIndex: 4 }} />
      ))}

      {/* epicenter avatar */}
      <div style={{ position: "absolute", left: "48%", top: "44%", transform: "translate(-50%,-50%)", zIndex: 6 }}>
        <span style={{ position: "absolute", inset: -8, borderRadius: "50%", border: `2px solid ${P.cyan}`, animation: "ping 2.4s ease-out infinite" }} />
        <div style={{ width: 30, height: 30, borderRadius: "50%", background: `linear-gradient(135deg,${P.pink},${P.cyan})`, border: "2px solid #fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800 }}>You</div>
      </div>
    </div>
  );
}

// ————————————————————— Memories —————————————————————
function Memories() {
  const reels = [
    { name: "Warehouse Rave", pins: 5, seed: "wm1" }, { name: "Lakeside BBQ", pins: 5, seed: "wm2" },
    { name: "Jazz Night", pins: 5, seed: "wm3" }, { name: "Rooftop NYE", pins: 5, seed: "wm4" },
  ];
  return (
    <div style={{ padding: "6px 20px 90px" }}>
      <div style={{ fontSize: 22, fontWeight: 800, padding: "6px 0 14px" }}>Memories</div>

      {/* battle live banner */}
      <div style={{ borderRadius: 18, padding: 16, marginBottom: 20, background: `linear-gradient(120deg, ${P.pink}22, ${P.cyan}18)`, border: `1px solid ${P.pink}55`, position: "relative", overflow: "hidden" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 11, fontWeight: 800, letterSpacing: 1, textTransform: "uppercase", color: P.gold }}>🥊 Battle live</span>
          <span style={{ fontSize: 12, color: P.dim }}>· ends in 18h</span>
        </div>
        <div style={{ fontSize: 17, fontWeight: 700, margin: "6px 0 3px" }}>Neon Rooftop</div>
        <div style={{ fontSize: 13, color: P.dim }}>17 photos in the ring · vote which 5 stay</div>
        <button className="tap" style={{ marginTop: 12, padding: "10px 18px", borderRadius: 12, border: "none", background: `linear-gradient(90deg,${P.pink},${P.cyan})`, color: "#fff", fontWeight: 800, fontSize: 14, cursor: "pointer", boxShadow: `0 6px 18px ${P.pink}55` }}>Vote now</button>
      </div>

      <div style={{ fontSize: 13, color: P.dim, marginBottom: 12, fontWeight: 600 }}>Pinned reels</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {reels.map((r) => (
          <div key={r.name} style={{ borderRadius: 16, overflow: "hidden", border: `1px solid ${P.line}`, background: P.surface }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gridTemplateRows: "1fr 1fr", height: 110, gap: 2 }}>
              {[0, 1, 2, 3].map((n) => (
                <div key={n} style={{ backgroundImage: `url(https://picsum.photos/seed/${r.seed}-${n}/160/160)`, backgroundSize: "cover", backgroundPosition: "center" }} />
              ))}
            </div>
            <div style={{ padding: "9px 11px" }}>
              <div style={{ fontSize: 14, fontWeight: 700 }}>{r.name}</div>
              <div style={{ fontSize: 12, color: P.gold }}>📍 {r.pins} on the map</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ————————————————————— Profile —————————————————————
function Profile() {
  const badges = [
    { i: "🪩", tier: P.gold, earned: true }, { i: "🍸", tier: "#C0C0C0", earned: true },
    { i: "🎤", tier: "#CD7F32", earned: true }, { i: "🍜", tier: "#CD7F32", earned: true },
    { i: "🌄", tier: "#3a2d5c", earned: false }, { i: "🎬", tier: "#3a2d5c", earned: false },
    { i: "🎉", tier: P.gold, earned: true }, { i: "⚽", tier: "#3a2d5c", earned: false },
  ];
  return (
    <div style={{ padding: "6px 20px 90px", textAlign: "center" }}>
      <div style={{ fontSize: 22, fontWeight: 800, padding: "6px 0 8px", textAlign: "left" }}>Profile</div>

      {/* pixel avatar epicenter */}
      <div style={{ display: "flex", justifyContent: "center", marginTop: 6 }}>
        <div style={{ position: "relative", width: 120, height: 120, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ position: "absolute", inset: 0, borderRadius: "50%", background: `radial-gradient(circle, ${P.cyan}44, transparent 70%)` }} />
          <PixelAvatar />
        </div>
      </div>
      <div style={{ fontSize: 20, fontWeight: 800, marginTop: 6 }}>Guillermo</div>
      <div style={{ fontSize: 13, color: P.gold, fontWeight: 700 }}>Level 7 · Night Owl</div>

      {/* XP bar */}
      <div style={{ margin: "14px 0 4px" }}>
        <div style={{ height: 10, borderRadius: 10, background: P.line, overflow: "hidden" }}>
          <div style={{ height: "100%", width: "68%", background: `linear-gradient(90deg,${P.pink},${P.cyan})` }} />
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: P.dim, marginTop: 5 }}>
          <span>1,360 XP</span><span>640 to Level 8</span>
        </div>
      </div>

      {/* stats */}
      <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
        {[["12", "hosted"], ["34", "attended"], ["18", "pinned"]].map(([n, l]) => (
          <div key={l} style={{ flex: 1, background: P.surface, border: `1px solid ${P.line}`, borderRadius: 14, padding: "12px 0" }}>
            <div style={{ fontSize: 20, fontWeight: 800 }}>{n}</div>
            <div style={{ fontSize: 11, color: P.dim }}>{l}</div>
          </div>
        ))}
      </div>

      {/* badges */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", margin: "22px 0 12px" }}>
        <span style={{ fontSize: 15, fontWeight: 700 }}>Badges</span>
        <span style={{ fontSize: 12, color: P.dim }}>colour = category · frame = tier</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12 }}>
        {badges.map((b, i) => (
          <div key={i} style={{ aspectRatio: "1", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24,
            background: b.earned ? P.surface : "rgba(255,255,255,.03)",
            border: `3px solid ${b.tier}`, opacity: b.earned ? 1 : 0.4,
            boxShadow: b.earned ? `0 0 0 1px ${P.ink}, 0 0 14px ${b.tier}55` : "none",
            filter: b.earned ? "none" : "grayscale(1)" }}>
            {b.i}
          </div>
        ))}
      </div>
    </div>
  );
}

// blocky 8-bit avatar with hat + shades (implies XP upgrades)
function PixelAvatar() {
  const s = 11; // pixel size
  const _ = null, K = "#2a1b4a", F = "#FFC9A3", H = "#FF3D8B", G = "#2DE2E6", W = "#fff", C = "#FFC24B";
  const grid = [
    [_, C, C, C, C, C, _, _],
    [C, C, C, C, C, C, C, _],
    [_, F, F, F, F, F, _, _],
    [F, G, G, F, G, G, F, _],
    [F, F, F, F, F, F, F, _],
    [F, F, H, H, H, F, F, _],
    [_, F, F, F, F, F, _, _],
    [_, K, K, _, K, K, _, _],
  ];
  return (
    <svg width={s * 8} height={s * 8} style={{ imageRendering: "pixelated", position: "relative", zIndex: 2, filter: `drop-shadow(0 6px 14px ${P.pink}66)` }}>
      {grid.map((row, y) => row.map((col, x) => col && (
        <rect key={`${x}-${y}`} x={x * s} y={y * s} width={s} height={s} fill={col} />
      )))}
    </svg>
  );
}

// ————————————————————— Nav —————————————————————
function Nav({ tab, setTab, onCreate }) {
  const items = [
    { k: "feed", label: "Feed", icon: "🏠" },
    { k: "map", label: "Map", icon: "📍" },
    { k: "create", label: "", icon: "+" },
    { k: "memories", label: "Memories", icon: "🥊" },
    { k: "profile", label: "Profile", icon: "👤" },
  ];
  return (
    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 78, background: "rgba(18,10,38,.92)", backdropFilter: "blur(12px)", borderTop: `1px solid ${P.line}`, display: "flex", alignItems: "center", justifyContent: "space-around", paddingBottom: 12, zIndex: 25 }}>
      {items.map((it) => {
        if (it.k === "create") {
          return (
            <button key="create" onClick={onCreate} className="tap" style={{ width: 56, height: 56, borderRadius: "50%", marginTop: -20, border: "none", cursor: "pointer", background: `linear-gradient(135deg,${P.pink},${P.cyan})`, color: "#fff", fontSize: 30, fontWeight: 300, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: `0 8px 22px ${P.pink}77` }}>+</button>
          );
        }
        const active = tab === it.k;
        return (
          <button key={it.k} onClick={() => setTab(it.k)} className="tap" style={{ background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 3, width: 60 }}>
            <span style={{ fontSize: 20, filter: active ? "none" : "grayscale(1)", opacity: active ? 1 : 0.55 }}>{it.icon}</span>
            <span style={{ fontSize: 10, fontWeight: 700, color: active ? P.text : P.dim }}>{it.label}</span>
          </button>
        );
      })}
    </div>
  );
}

// ————————————————————— Create sheet —————————————————————
function CreateSheet({ onClose }) {
  const [cat, setCat] = useState("Disco");
  const [priv, setPriv] = useState("All Friends");
  const cats = Object.keys(CATS);
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 40, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
      <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,.55)" }} />
      <div style={{ position: "relative", background: P.ink2, borderRadius: "26px 26px 36px 36px", padding: "10px 20px 26px", animation: "sheet .3s ease", maxHeight: "88%", overflowY: "auto" }} className="scr">
        <div style={{ width: 40, height: 4, borderRadius: 4, background: P.line, margin: "0 auto 14px" }} />
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <div style={{ fontSize: 20, fontWeight: 800 }}>New veep</div>
          <button onClick={onClose} className="tap" style={{ background: "none", border: "none", color: P.dim, fontSize: 22, cursor: "pointer" }}>×</button>
        </div>

        <div style={{ fontSize: 13, fontWeight: 700, color: P.dim, marginBottom: 8 }}>Category</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 8, marginBottom: 18 }}>
          {cats.map((c) => (
            <button key={c} onClick={() => setCat(c)} className="tap" style={{ padding: "10px 0", borderRadius: 12, cursor: "pointer", border: `1px solid ${cat === c ? CATS[c].c : P.line}`, background: cat === c ? `${CATS[c].c}22` : "transparent", display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
              <span style={{ fontSize: 18 }}>{CATS[c].i}</span>
              <span style={{ fontSize: 9, fontWeight: 700, color: cat === c ? CATS[c].c : P.dim }}>{c}</span>
            </button>
          ))}
        </div>

        <div style={{ fontSize: 13, fontWeight: 700, color: P.dim, marginBottom: 8 }}>What's the plan?</div>
        <div style={{ background: P.surface, border: `1px solid ${P.line}`, borderRadius: 14, padding: "14px 14px", color: P.dim, fontSize: 15, marginBottom: 6 }}>
          e.g. Neon Rooftop — bring your dancing shoes
        </div>
        <div style={{ fontSize: 11, color: P.dim, marginBottom: 18, opacity: 0.7 }}>This doubles as the title.</div>

        <div style={{ fontSize: 13, fontWeight: 700, color: P.dim, marginBottom: 8 }}>Who can see it</div>
        <div style={{ display: "flex", gap: 8, marginBottom: 22 }}>
          {["All Friends", "Invite Only"].map((o) => (
            <button key={o} onClick={() => setPriv(o)} className="tap" style={{ flex: 1, padding: "12px 0", borderRadius: 12, cursor: "pointer", fontSize: 14, fontWeight: 700, border: `1px solid ${priv === o ? P.cyan : P.line}`, background: priv === o ? `${P.cyan}1c` : "transparent", color: priv === o ? P.cyan : P.dim }}>{o}</button>
          ))}
        </div>

        <button className="tap" style={{ width: "100%", padding: "16px", borderRadius: 15, border: "none", cursor: "pointer", fontSize: 16, fontWeight: 800, color: "#fff", background: `linear-gradient(90deg,${P.pink},${P.cyan})`, boxShadow: `0 8px 24px ${P.pink}55` }}>Post veep</button>
      </div>
    </div>
  );
}
