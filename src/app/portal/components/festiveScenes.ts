/** Canvas scenes for animated announcements. Each scene returns a draw function called every frame. */
type Ctx = CanvasRenderingContext2D;
export type Draw = (ctx: Ctx, dt: number, t: number) => void;

const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const pick = <T,>(a: T[]) => a[Math.floor(Math.random() * a.length)];
const TAU = Math.PI * 2;

interface Spark { x: number; y: number; vx: number; vy: number; life: number; max: number; hue: number }
interface Rocket { x: number; y: number; ty: number; vx: number; hue: number }

/** Rockets that climb and burst. Trails come from fading the canvas toward transparent instead of clearing it. */
function fireworks(w: number, h: number, hues: number[], every: [number, number], area = 0.5): Draw {
  const rockets: Rocket[] = [];
  let sparks: Spark[] = [];
  let next = 0.3;
  return (ctx, dt) => {
    ctx.globalCompositeOperation = "destination-out";
    ctx.fillStyle = "rgba(0,0,0,0.2)";
    ctx.fillRect(0, 0, w, h);
    ctx.globalCompositeOperation = "lighter";
    next -= dt;
    if (next <= 0) { rockets.push({ x: rnd(w * 0.08, w * 0.92), y: h, ty: rnd(h * 0.12, h * area), vx: rnd(-14, 14), hue: pick(hues) }); next = rnd(...every); }
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.y -= (h * 0.95 + 40) * dt; r.x += r.vx * dt;
      ctx.fillStyle = `hsl(${r.hue} 100% 80%)`; ctx.beginPath(); ctx.arc(r.x, r.y, 1.8, 0, TAU); ctx.fill();
      if (r.y <= r.ty) {
        const n = Math.floor(rnd(46, 78)), ring = Math.random() < 0.45, base = ring ? rnd(70, 110) : 0;
        for (let k = 0; k < n; k++) {
          const a = (k / n) * TAU + rnd(-0.05, 0.05), sp = ring ? base : rnd(25, 125);
          sparks.push({ x: r.x, y: r.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 0, max: rnd(0.9, 1.7), hue: r.hue + rnd(-14, 14) });
        }
        rockets.splice(i, 1);
      }
    }
    sparks = sparks.filter((s) => s.life < s.max);
    for (const s of sparks) {
      s.life += dt; s.vy += 70 * dt; s.vx *= 1 - 1.1 * dt; s.vy *= 1 - 0.6 * dt; s.x += s.vx * dt; s.y += s.vy * dt;
      const k = 1 - s.life / s.max;
      ctx.fillStyle = `hsl(${s.hue} 100% ${55 + 25 * k}% / ${k})`;
      ctx.beginPath(); ctx.arc(s.x, s.y, 0.8 + 1.8 * k, 0, TAU); ctx.fill();
    }
  };
}

function star4(ctx: Ctx, x: number, y: number, r: number) {
  ctx.beginPath();
  for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4 - Math.PI / 2, rr = i % 2 ? r * 0.28 : r; ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
  ctx.closePath(); ctx.fill();
}
function glow(ctx: Ctx, x: number, y: number, r: number, color: string) {
  const g = ctx.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, color); g.addColorStop(1, "transparent");
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
}

// ───────────── New Year ─────────────
function newYear(w: number, h: number): Draw {
  const fw = fireworks(w, h, [48, 330, 190, 280, 12, 140], [0.35, 0.9]);
  const stars = Array.from({ length: 50 }, () => ({ x: rnd(0, w), y: rnd(0, h * 0.7), p: rnd(0, TAU), s: rnd(1, 3) }));
  return (ctx, dt, t) => {
    fw(ctx, dt, t);
    ctx.globalCompositeOperation = "lighter";
    for (const s of stars) { ctx.fillStyle = `rgba(255,255,255,${0.12 + 0.2 * Math.sin(t * s.s + s.p)})`; ctx.fillRect(s.x, s.y, 1.5, 1.5); }
  };
}

// ───────────── Christmas ─────────────
function christmas(w: number, h: number, ov = false): Draw {
  const flakes = Array.from({ length: Math.round(ov ? Math.min(190, w / 7) : Math.min(130, w / 5)) }, () => ({ x: rnd(0, w), y: rnd(0, h), r: rnd(ov ? 1.2 : 0.8, ov ? 4.2 : 3.2), p: rnd(0, TAU), v: rnd(14, 46) }));
  const colors = ["#ff3b3b", "#ffd24a", "#38d27a", "#4aa8ff"];
  const treeX = w - 82;
  return (ctx, dt, t) => {
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = "source-over";
    // light string with scalloped wire (in page mode it hangs just under the navbar)
    ctx.save(); if (ov) ctx.translate(0, 84);
    ctx.strokeStyle = "rgba(255,255,255,0.35)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(0, 6);
    const step = 40;
    for (let x = 0; x < w; x += step) ctx.quadraticCurveTo(x + step / 2, 22, x + step, 6);
    ctx.stroke();
    for (let i = 0, x = step / 2; x < w; x += step, i++) {
      const y = 6 + 16 * 0.5 * 1 + 2, tw = 0.55 + 0.45 * Math.sin(t * 3 + i * 1.3), c = colors[i % 4];
      ctx.globalCompositeOperation = "lighter"; glow(ctx, x, y + 2, 15, c + Math.round(tw * 90).toString(16).padStart(2, "0"));
      ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 0.5 + 0.5 * tw; ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x, y + 4, 3.2, 5, 0, 0, TAU); ctx.fill(); ctx.globalAlpha = 1;
    }
    ctx.restore();
    if (w > 520 && !ov) { // tree
      const base = h - 8;
      ctx.fillStyle = "#5b3a1e"; ctx.fillRect(treeX - 6, base - 16, 12, 16);
      [[62, 70, 0], [50, 62, 42], [38, 54, 80]].forEach(([half, tall, up], li) => {
        ctx.fillStyle = li % 2 ? "#17803f" : "#0f6a35"; ctx.beginPath(); ctx.moveTo(treeX, base - 16 - up - tall); ctx.lineTo(treeX + half, base - 16 - up); ctx.lineTo(treeX - half, base - 16 - up); ctx.closePath(); ctx.fill();
      });
      for (let i = 0; i < 9; i++) {
        const lx = treeX + Math.sin(i * 2.1) * (10 + (i % 3) * 14), ly = base - 36 - (i * 17) % 100;
        ctx.globalCompositeOperation = "lighter"; ctx.fillStyle = colors[i % 4]; ctx.globalAlpha = 0.4 + 0.6 * Math.abs(Math.sin(t * 2.4 + i)); ctx.beginPath(); ctx.arc(lx, ly, 3, 0, TAU); ctx.fill(); ctx.globalAlpha = 1;
      }
      const sy = base - 16 - 80 - 54 - 8;
      ctx.globalCompositeOperation = "lighter"; glow(ctx, treeX, sy, 26 + 5 * Math.sin(t * 3), "rgba(255,225,120,.7)"); ctx.fillStyle = "#ffe27a"; star4(ctx, treeX, sy, 11);
    }
    // snow
    ctx.globalCompositeOperation = "source-over";
    for (const f of flakes) {
      f.y += f.v * dt * (0.5 + f.r / 3); f.x += Math.sin(t * 0.9 + f.p) * 14 * dt;
      if (f.y > h + 4) { f.y = -4; f.x = rnd(0, w); }
      ctx.fillStyle = `rgba(255,255,255,${0.35 + f.r / 5})`; ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, TAU); ctx.fill();
      if (ov) { ctx.strokeStyle = "rgba(110,140,190,0.45)"; ctx.lineWidth = 0.8; ctx.stroke(); } // keeps flakes visible on light sections
    }
  };
}

// ───────────── Diwali ─────────────
function diwali(w: number, h: number): Draw {
  const fw = fireworks(w, h, [38, 45, 28, 350, 52], [0.8, 1.7], 0.45);
  const n = Math.max(3, Math.floor(w / 110)), gap = w / n;
  const sparks: Spark[] = [];
  return (ctx, dt, t) => {
    fw(ctx, dt, t);
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < n; i++) {
      const x = gap * (i + 0.5), y = h - 30, fl = Math.sin(t * 9 + i * 1.7) * 2 + Math.sin(t * 17 + i) * 1.2;
      glow(ctx, x, y - 14, 52 + fl * 2, "rgba(255,170,40,0.34)");
      if (Math.random() < dt * 1.6) sparks.push({ x: x + rnd(-6, 6), y: y - 14, vx: rnd(-8, 8), vy: -rnd(22, 52), life: 0, max: rnd(0.9, 1.8), hue: rnd(35, 55) });
      ctx.globalCompositeOperation = "source-over";
      const bowl = ctx.createLinearGradient(x, y, x, y + 24); bowl.addColorStop(0, "#e07a2a"); bowl.addColorStop(1, "#7a2a0c");
      ctx.fillStyle = bowl; ctx.beginPath(); ctx.moveTo(x - 24, y); ctx.quadraticCurveTo(x, y + 34, x + 24, y); ctx.quadraticCurveTo(x + 30, y - 3, x + 24, y - 6); ctx.lineTo(x - 24, y - 6); ctx.quadraticCurveTo(x - 30, y - 3, x - 24, y); ctx.fill();
      ctx.strokeStyle = "#ffd36b"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(x - 24, y - 3); ctx.lineTo(x + 24, y - 3); ctx.stroke();
      const fh = 22 + fl, fg = ctx.createLinearGradient(x, y - 6 - fh, x, y - 6); fg.addColorStop(0, "#fff6c2"); fg.addColorStop(0.5, "#ffb326"); fg.addColorStop(1, "#ff5a14");
      ctx.fillStyle = fg; ctx.beginPath(); ctx.moveTo(x, y - 6 - fh); ctx.bezierCurveTo(x + 9, y - 14, x + 7, y - 6, x, y - 5); ctx.bezierCurveTo(x - 7, y - 6, x - 9, y - 14, x, y - 6 - fh); ctx.fill();
      ctx.globalCompositeOperation = "lighter";
    }
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i]; s.life += dt; if (s.life > s.max) { sparks.splice(i, 1); continue; }
      s.x += s.vx * dt + Math.sin(t * 5 + i) * 6 * dt; s.y += s.vy * dt; const k = 1 - s.life / s.max;
      ctx.fillStyle = `hsl(${s.hue} 100% 65% / ${k})`; ctx.beginPath(); ctx.arc(s.x, s.y, 1.3 * k + 0.4, 0, TAU); ctx.fill();
    }
  };
}

// ───────────── Holi ─────────────
function holi(w: number, h: number): Draw {
  const cols = ["#ff2d95", "#ffd400", "#22d3ee", "#8b5cf6", "#22c55e", "#ff6a00"];
  interface Puff { x: number; y: number; vx: number; vy: number; r: number; life: number; max: number; c: string }
  let puffs: Puff[] = [];
  let next = 0.1;
  return (ctx, dt) => {
    ctx.clearRect(0, 0, w, h);
    next -= dt;
    if (next <= 0) {
      const x = rnd(w * 0.1, w * 0.9), y = rnd(h * 0.15, h * 0.8), c1 = pick(cols), c2 = pick(cols);
      for (let i = 0; i < 38; i++) { const a = rnd(0, TAU), sp = rnd(25, 190); puffs.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: rnd(6, 20), life: 0, max: rnd(1.5, 2.8), c: i % 2 ? c1 : c2 }); }
      next = rnd(0.45, 1.1);
    }
    puffs = puffs.filter((p) => p.life < p.max);
    for (const p of puffs) {
      p.life += dt; const d = Math.pow(0.04, dt); p.vx *= d; p.vy = p.vy * d + 14 * dt; p.x += p.vx * dt; p.y += p.vy * dt;
      const k = 1 - p.life / p.max;
      ctx.globalAlpha = 0.16 * k; ctx.fillStyle = p.c; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * (1.6 - 0.4 * k), 0, TAU); ctx.fill();
      ctx.globalAlpha = 0.42 * k; ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 0.55, 0, TAU); ctx.fill();
    }
    ctx.globalAlpha = 1;
  };
}

// ───────────── Eid ─────────────
function eid(w: number, h: number, ov = false): Draw {
  const stars = Array.from({ length: 80 }, (_, i) => ({ x: rnd(0, w), y: rnd(0, h), p: rnd(0, TAU), s: rnd(0.8, 2.6), big: i < 12 }));
  const lanterns = (ov ? [] : [w - 250, w - 178, w - 330]).filter((x) => x > w * 0.45).map((x, i) => ({ x, rope: 26 + i * 18, c: ["#ffcf5a", "#4fd1c5", "#ff7ab6"][i], ph: i * 1.7 }));
  let shoot: { x: number; y: number; life: number } | null = null; let next = 3;
  return (ctx, dt, t) => {
    ctx.clearRect(0, 0, w, h);
    ctx.globalCompositeOperation = "lighter";
    for (const s of stars) { ctx.fillStyle = `rgba(255,255,255,${0.15 + 0.5 * Math.abs(Math.sin(t * s.s + s.p))})`; if (s.big) star4(ctx, s.x, s.y, 4 + 2 * Math.sin(t * 2 + s.p)); else ctx.fillRect(s.x, s.y, 1.4, 1.4); }
    next -= dt; if (next <= 0 && !shoot) { shoot = { x: rnd(0, w * 0.6), y: rnd(0, h * 0.4), life: 0 }; next = rnd(4, 8); }
    if (shoot) { shoot.life += dt; const k = shoot.life / 0.8, x = shoot.x + k * 200, y = shoot.y + k * 90; const g = ctx.createLinearGradient(x - 70, y - 31, x, y); g.addColorStop(0, "transparent"); g.addColorStop(1, "rgba(255,255,255,.9)"); ctx.strokeStyle = g; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x - 70, y - 31); ctx.lineTo(x, y); ctx.stroke(); if (k >= 1) shoot = null; }
    const mx = w - 70, my = (ov ? 150 : h * 0.38) + Math.sin(t * 0.9) * 4, R = ov ? 34 : Math.min(40, h * 0.22);
    glow(ctx, mx, my, R * 3, "rgba(255,225,140,.25)");
    ctx.globalCompositeOperation = "source-over";
    const mg = ctx.createLinearGradient(mx - R, my - R, mx + R, my + R); mg.addColorStop(0, "#fff3c0"); mg.addColorStop(1, "#e8b84a");
    ctx.fillStyle = mg; ctx.beginPath(); ctx.arc(mx, my, R, 0, TAU); ctx.arc(mx + R * 0.42, my - R * 0.12, R * 0.84, 0, TAU, true); ctx.fill("evenodd");
    ctx.fillStyle = "#fff3c0"; star4(ctx, mx - R * 0.15, my - R * 0.1, 6 + Math.sin(t * 3));
    for (const l of lanterns) {
      const a = Math.sin(t * 1.2 + l.ph) * 0.14, ox = l.x, oy = 0, bx = ox + Math.sin(a) * (l.rope + 26), by = oy + Math.cos(a) * (l.rope + 26);
      ctx.strokeStyle = "rgba(255,255,255,.4)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(bx, by - 12); ctx.stroke();
      ctx.save(); ctx.translate(bx, by); ctx.rotate(a);
      ctx.globalCompositeOperation = "lighter"; glow(ctx, 0, 6, 46, l.c + "55");
      ctx.globalCompositeOperation = "source-over"; ctx.fillStyle = l.c; ctx.globalAlpha = 0.9;
      ctx.beginPath(); ctx.moveTo(-6, -12); ctx.lineTo(6, -12); ctx.lineTo(13, 0); ctx.lineTo(8, 22); ctx.lineTo(-8, 22); ctx.lineTo(-13, 0); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1;
      ctx.fillStyle = `rgba(255,250,220,${0.55 + 0.25 * Math.sin(t * 6 + l.ph)})`; ctx.beginPath(); ctx.ellipse(0, 5, 4, 9, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = "#6b4a14"; ctx.fillRect(-7, -15, 14, 3); ctx.fillRect(-6, 22, 12, 3);
      ctx.restore();
    }
  };
}

// ───────────── Republic / Independence Day ─────────────
function tricolour(w: number, h: number, ov = false): Draw {
  const bits = Array.from({ length: Math.round(ov ? Math.min(110, w / 9) : Math.min(60, w / 12)) }, () => ({ x: rnd(0, w), y: rnd(-h, h), v: rnd(26, 70), r: rnd(0, TAU), vr: rnd(-4, 4), c: pick(["#ff9933", "#ffffff", "#2fbf4a"]), s: rnd(4, 8), p: rnd(0, TAU) }));
  const cx = w - 78, cy = h * 0.4, R = Math.min(46, h * 0.26);
  const band = (ctx: Ctx, t: number, y0: number, th: number, c: string, ph: number) => {
    ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(0, h);
    for (let x = 0; x <= w; x += 8) ctx.lineTo(x, y0 + Math.sin(x / 90 + t * 1.6 + ph) * 8);
    for (let x = w; x >= 0; x -= 8) ctx.lineTo(x, y0 + th + Math.sin(x / 90 + t * 1.6 + ph) * 8);
    ctx.closePath(); ctx.fill();
  };
  return (ctx, dt, t) => {
    ctx.clearRect(0, 0, w, h);
    const y = h - 58;
    if (!ov) { band(ctx, t, y, 18, "#ff9933", 0); band(ctx, t, y + 18, 18, "#ffffff", 0.35); band(ctx, t, y + 36, 18, "#138808", 0.7); }
    if (w > 480 && !ov) {
      ctx.globalCompositeOperation = "lighter"; glow(ctx, cx, cy, R * 2.2, "rgba(120,140,255,.25)"); ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "rgba(255,255,255,.95)"; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.fill();
      ctx.strokeStyle = "#1d2fb8"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.arc(cx, cy, R - 4, 0, TAU); ctx.stroke();
      ctx.lineWidth = 1.2; ctx.beginPath();
      for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU + t * 0.6; ctx.moveTo(cx + Math.cos(a) * 6, cy + Math.sin(a) * 6); ctx.lineTo(cx + Math.cos(a) * (R - 4), cy + Math.sin(a) * (R - 4)); }
      ctx.stroke(); ctx.fillStyle = "#1d2fb8"; ctx.beginPath(); ctx.arc(cx, cy, 5, 0, TAU); ctx.fill();
    }
    for (const b of bits) {
      b.y += b.v * dt; b.r += b.vr * dt; if (b.y > h + 10) { b.y = -10; b.x = rnd(0, w); }
      ctx.save(); ctx.translate(b.x + Math.sin(t + b.p) * 10, b.y); ctx.rotate(b.r); ctx.fillStyle = b.c; ctx.globalAlpha = 0.85; ctx.fillRect(-b.s / 2, -b.s / 4, b.s, b.s / 2); ctx.restore();
    }
    ctx.globalAlpha = 1;
  };
}

// ───────────── Indian festival: marigold petals + rangoli ─────────────
function festival(w: number, h: number, ov = false): Draw {
  const cols = ["#ff9f1c", "#ffbf00", "#ff7b00", "#e85d04", "#ffd23f"];
  const petals = Array.from({ length: Math.round(ov ? Math.min(90, w / 10) : Math.min(64, w / 9)) }, () => ({ x: rnd(0, w), y: rnd(0, h), v: rnd(22, 56), p: rnd(0, TAU), r: rnd(0, TAU), vr: rnd(-1.5, 1.5), s: rnd(5, 11), c: pick(cols) }));
  const cx = w - 90, cy = h / 2;
  const palette = ["#ffd23f", "#ff4d6d", "#ff9f1c", "#2ec4b6", "#f72585"];
  return (ctx, dt, t) => {
    ctx.clearRect(0, 0, w, h);
    if (w > 500 && !ov) {
      const maxR = Math.min(78, h * 0.42);
      ctx.globalCompositeOperation = "lighter"; glow(ctx, cx, cy, maxR * 1.6, "rgba(255,190,80,.22)"); ctx.globalCompositeOperation = "source-over";
      for (let l = 3; l >= 0; l--) {
        const n = 8 + l * 4, rr = 14 + l * (maxR - 14) / 4, dir = l % 2 ? -1 : 1;
        for (let i = 0; i < n; i++) {
          const a = (i / n) * TAU + t * 0.28 * dir; ctx.fillStyle = palette[(i + l) % palette.length]; ctx.globalAlpha = 0.9;
          ctx.beginPath(); ctx.ellipse(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, 9 + l * 1.5, 4.5 + l * 0.6, a, 0, TAU); ctx.fill();
        }
      }
      ctx.globalAlpha = 1; ctx.fillStyle = "#fff3c0"; ctx.beginPath(); ctx.arc(cx, cy, 7 + Math.sin(t * 3), 0, TAU); ctx.fill();
      for (let i = 0; i < 28; i++) { const a = (i / 28) * TAU - t * 0.2; ctx.fillStyle = `rgba(255,236,170,${0.5 + 0.5 * Math.sin(t * 3 + i)})`; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * (maxR + 10), cy + Math.sin(a) * (maxR + 10), 1.8, 0, TAU); ctx.fill(); }
    }
    for (const p of petals) {
      p.y += p.v * dt; p.r += p.vr * dt; if (p.y > h + 12) { p.y = -12; p.x = rnd(0, w); }
      ctx.fillStyle = p.c; ctx.globalAlpha = 0.85; ctx.beginPath();
      ctx.ellipse(p.x + Math.sin(t * 0.8 + p.p) * 22, p.y, p.s, p.s * 0.45 * Math.abs(Math.cos(t * 1.5 + p.p)) + 1, p.r, 0, TAU); ctx.fill();
    }
    ctx.globalAlpha = 1;
  };
}

// ───────────── Celebration: confetti cannons + balloons ─────────────
function celebration(w: number, h: number): Draw {
  const cols = ["#ff4d6d", "#ffd23f", "#4cc9f0", "#80ed99", "#c77dff", "#ffffff"];
  interface Bit { x: number; y: number; vx: number; vy: number; r: number; vr: number; c: string; life: number; s: number }
  let bits: Bit[] = [];
  const balloons = Array.from({ length: Math.max(3, Math.min(8, Math.round(w / 110))) }, (_, i) => ({ x: ((i + 0.5) / 8) * w * 0.9 + w * 0.08, y: rnd(h * 0.2, h + 60), v: rnd(16, 34), c: pick(cols.slice(0, 5)), p: rnd(0, TAU) }));
  let next = 0.2;
  return (ctx, dt, t) => {
    ctx.clearRect(0, 0, w, h);
    for (const b of balloons) {
      b.y -= b.v * dt; if (b.y < -60) { b.y = h + 50; b.v = rnd(16, 34); }
      const x = b.x + Math.sin(t * 0.8 + b.p) * 12;
      ctx.strokeStyle = "rgba(255,255,255,.4)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x, b.y + 21); ctx.quadraticCurveTo(x + 6 * Math.sin(t * 2 + b.p), b.y + 38, x, b.y + 54); ctx.stroke();
      ctx.fillStyle = b.c; ctx.globalAlpha = 0.92; ctx.beginPath(); ctx.ellipse(x, b.y, 15, 19, 0, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.moveTo(x, b.y + 19); ctx.lineTo(x - 3, b.y + 24); ctx.lineTo(x + 3, b.y + 24); ctx.fill();
      ctx.fillStyle = "rgba(255,255,255,.45)"; ctx.beginPath(); ctx.ellipse(x - 5, b.y - 6, 3, 6, -0.5, 0, TAU); ctx.fill(); ctx.globalAlpha = 1;
    }
    next -= dt;
    if (next <= 0) {
      for (const side of [0, 1]) for (let i = 0; i < 28; i++) { const a = side ? rnd(-2.6, -1.9) : rnd(-1.25, -0.55), sp = rnd(190, 400); bits.push({ x: side ? w - 6 : 6, y: h - 6, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: rnd(0, TAU), vr: rnd(-9, 9), c: pick(cols), life: 0, s: rnd(4, 8) }); }
      next = rnd(1.8, 2.8);
    }
    bits = bits.filter((b) => b.life < 3.2 && b.y < h + 20);
    for (const b of bits) {
      b.life += dt; b.vy += 360 * dt; b.vx *= 1 - 1.2 * dt; b.vy *= 1 - 0.5 * dt; b.x += b.vx * dt; b.y += b.vy * dt; b.r += b.vr * dt;
      ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.r); ctx.fillStyle = b.c; ctx.globalAlpha = Math.min(1, 3.2 - b.life); ctx.scale(1, Math.cos(b.r * 1.3)); ctx.fillRect(-b.s / 2, -b.s / 4, b.s, b.s / 2); ctx.restore();
    }
    ctx.globalAlpha = 1;
  };
}

const SCENES: Record<string, (w: number, h: number, ov?: boolean) => Draw> = { "new-year": newYear, christmas, diwali, holi, eid, tricolour, festival, celebration };

/** `overlay` draws a page-wide effect (no backgrounds or large ornaments) meant to float above the whole website. */
export function createScene(theme: string, w: number, h: number, overlay = false): Draw | null {
  if (overlay && theme === "diwali") return fireworks(w, h, [38, 45, 28, 350, 52], [0.6, 1.3], 0.6);
  return SCENES[theme]?.(w, h, overlay) ?? null;
}
