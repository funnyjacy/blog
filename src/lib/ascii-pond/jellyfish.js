// The jellyfish: a glassy bell that pulses and drifts, trailing a veil of tentacles.
// A species module for the pond engine (see `species` in pond.js for the interface).
import { TAU, clamp, rand, smoothstep, lineGlyph, packRgb, hash3, repel } from "./util.js";

// ─── palette ────────────────────────────────────────────────────────────────
/** Jellyfish colours per theme, merged into the pond's palette (keys must not clash with other species).
 *  A cold, faint glow: cyan bell, brighter rim, pale core, dim tentacles. */
const COLORS = {
  dark: {
    bell: [128, 190, 230],
    rim: [188, 228, 255],
    core: [226, 244, 255],
    tent: [120, 168, 212],
    /** Alpha multiplier for this theme: on a dark page the glyphs carry themselves. */
    ink: 1,
    /** Fraction of dome cells etched with dots. */
    dense: 0.12,
  },
  light: {
    bell: [58, 112, 172],
    rim: [20, 66, 130],
    core: [10, 48, 108],
    tent: [62, 112, 168],
    /** Glyphs fade into a white page far more than into a dark one: ink them up to match. */
    ink: 2.2,
    dense: 0.42,
  },
};

/** A cell's glyph is only replaced when the new one is as strong: deeper jellies paint first. */
function put(grid, i, glyph, rgb, alpha) {
  if (grid.alpha[i] >= alpha) return;
  grid.glyph[i] = glyph.charCodeAt(0);
  grid.color[i] = packRgb(rgb);
  grid.alpha[i] = alpha;
}

/** Rasterise a straight stretch of tentacle, following its direction in glyphs. */
function plotLine(grid, cols, rows, cw, ch, x0, y0, x1, y1, rgb, alpha) {
  const len = Math.hypot(x1 - x0, y1 - y0);
  const steps = Math.max(1, Math.ceil(len / (Math.min(cw, ch) * 0.7)));
  const glyph = lineGlyph(x1 - x0, y1 - y0);
  for (let k = 0; k <= steps; k++) {
    const x = x0 + ((x1 - x0) * k) / steps;
    const y = y0 + ((y1 - y0) * k) / steps;
    const c = Math.floor(x / cw), r = Math.floor(y / ch);
    if (c < 0 || r < 0 || c >= cols || r >= rows) continue;
    put(grid, r * cols + c, glyph, rgb, alpha);
  }
}

// ─── life ───────────────────────────────────────────────────────────────────
/** Add one jellyfish; `offscreen` starts it just outside an edge, drifting in. */
function spawn(pond, species, { offscreen = false } = {}) {
  const W = pond.width, H = pond.height;
  const base = clamp(Math.min(W, H) * 0.13, 26, 84);
  const radius = base * rand(0.55, 1);
  const margin = radius + 24;
  let x, y;
  if (offscreen) {
    const edge = Math.floor(rand(0, 3));
    if (edge === 0) { x = -margin; y = rand(H * 0.15, H * 0.85); }
    else if (edge === 1) { x = W + margin; y = rand(H * 0.15, H * 0.85); }
    else { x = rand(W * 0.2, W * 0.8); y = H + margin; }
  } else {
    x = rand(margin, Math.max(margin + 1, W - margin));
    y = rand(margin, Math.max(margin + 1, H - margin));
  }
  // Three long tentacles spread across the skirt, jittered so no two jellies hang the same.
  const spots = [];
  for (let i = 0; i < 3; i++) spots.push((i / 2 - 0.5) * 1.4 + rand(-0.1, 0.1));
  // Three short frilly oral arms hang from under the middle of the bell.
  const arms = [];
  for (let i = 0; i < 3; i++) arms.push((i / 2 - 0.5) * 0.6 + rand(-0.05, 0.05));
  pond.creatures.push({
    species,
    id: pond.nextId++,
    x, y,
    vx: 0, vy: 0, tilt: 0,
    radius,
    tentLen: radius * rand(0.9, 1.4),
    depth: rand(0.35, 1),
    pace: rand(7, 14),
    pulseThrust: rand(9, 15),
    period: rand(3.2, 5.4),
    phase: rand(0, 300),
    pulse: 0,
    goalX: x, goalY: y,
    nextGoal: rand(0, 6),
    wander: rand(0, TAU),
    spots, arms,
    leaving: false,
  });
}

/** How many jellyfish a pond of this size holds. */
function wanted(pond, { count = "auto" }) {
  if (count !== "auto") return count;
  return clamp(Math.round((pond.width * pond.height) / 260000), 3, 7);
}

function seed(pond, species, config) {
  const n = wanted(pond, config);
  for (let i = 0; i < n; i++) spawn(pond, species);
}

/** The window settled at a new size: new jellies drift in, extras drift out and fade away. */
function grow(pond, species, config) {
  const want = wanted(pond, config);
  const mine = pond.creatures.filter((c) => c.species === species);
  const staying = mine.filter((c) => !c.leaving);
  let need = want - staying.length;
  for (const j of mine) if (need > 0 && j.leaving) { j.leaving = false; need--; }
  for (; need > 0; need--) spawn(pond, species, { offscreen: true });
  const edge = (j) => Math.min(j.x, pond.width - j.x, j.y, pond.height - j.y);
  staying.sort((a, b) => edge(a) - edge(b));
  for (let i = 0; i < -need; i++) staying[i].leaving = true;
}

// ─── motion ─────────────────────────────────────────────────────────────────
/** Its pulse cycle: a quick contraction (the bell squeezes and pushes it up), then a long relax. */
const CONTRACT = 0.3;
function pulseOf(j, t) {
  const cyc = (t + j.phase) / j.period;
  const ph = cyc - Math.floor(cyc);
  return ph < CONTRACT ? Math.sin((ph / CONTRACT) * Math.PI) : 0;
}

/** Steering push from content boxes, shared scratch (see repel). */
const PUSH = { x: 0, y: 0 };

function step(pond, j, dt) {
  const W = pond.width, H = pond.height, t = pond.time;
  const c = pulseOf(j, t);
  j.pulse = c;

  let vx = 0, vy = 0;
  if (j.leaving) {
    // Head out over the nearest edge; once out of sight it is gone.
    const edges = [[j.x, -1, 0], [W - j.x, 1, 0], [j.y, 0, -1], [H - j.y, 0, 1]];
    const [, ox, oy] = edges.reduce((a, b) => (b[0] < a[0] ? b : a));
    vx = ox * 26;
    vy = oy * 26;
    if (j.x < -j.radius * 2 || j.x > W + j.radius * 2 || j.y < -j.tentLen - j.radius || j.y > H + j.radius) j.gone = true;
  } else {
    if (t > j.nextGoal) {
      const m = j.radius + 20;
      j.goalX = rand(m, Math.max(m + 1, W - m));
      j.goalY = rand(m, Math.max(m + 1, H - m));
      j.nextGoal = t + rand(9, 22);
    }
    const dx = j.goalX - j.x, dy = j.goalY - j.y;
    const d = Math.hypot(dx, dy) || 1;
    // It drifts toward a far point, easing off as it gets there.
    const ease = smoothstep(0, j.radius * 2, d);
    vx = (dx / d) * j.pace * ease;
    vy = (dy / d) * j.pace * ease;
    // Each contraction lifts it; a slow sideways current carries it along.
    vy -= c * j.pulseThrust;
    vx += Math.sin(t * 0.23 + j.wander) * 3;
    // Page content: it makes way, but gently — a jellyfish is unhurried.
    if (pond.avoid.length) {
      repel(pond.avoid, j.x, j.y, j.radius * 1.5, PUSH);
      vx += PUSH.x * 14 * (1 - c);
      vy += PUSH.y * 14 * (1 - c);
    }
    const m = j.radius + 12;
    if (j.x < m) vx += (m - j.x) * 0.8;
    else if (j.x > W - m) vx -= (j.x - (W - m)) * 0.8;
    if (j.y < m) vy += (m - j.y) * 0.8;
    else if (j.y > H - m) vy -= (j.y - (H - m)) * 0.8;
  }

  const k = Math.min(1, dt * 0.9);
  j.vx += (vx - j.vx) * k;
  j.vy += (vy - j.vy) * k;

  // Two bells don't overlap: a soft push apart keeps the group read as separate jellies, not a smear.
  for (const o of pond.creatures) {
    if (o === j || o.species !== j.species || o.gone) continue;
    const dx = j.x - o.x, dy = j.y - o.y;
    const min = (j.radius + o.radius) * 1.5;
    const d = Math.hypot(dx, dy);
    if (d > 0.1 && d < min) {
      const push = (1 - d / min) * 22;
      j.vx += (dx / d) * push * dt * 3;
      j.vy += (dy / d) * push * dt * 3;
    }
  }

  j.x += j.vx * dt;
  j.y += j.vy * dt;

  // It leans into the current, and sways a little on its own.
  const wantTilt = clamp(j.vx * 0.014, -0.26, 0.26) + Math.sin(t * 0.4 + j.phase) * 0.05;
  j.tilt += (wantTilt - j.tilt) * Math.min(1, dt * 0.8);
}

// ─── drawing ────────────────────────────────────────────────────────────────
function draw(renderer, j, t) {
  const { cellW: cw, cellH: ch, cols, rows, grid, palette: P } = renderer;
  const c = pulseOf(j, t);
  const R = j.radius;
  // The pump: the bell widens and flattens as it squeezes.
  const rx = R * (1 + 0.08 * c);
  const ry = R * 0.82 * (1 - 0.14 * c);
  const cx = j.x, cy = j.y;
  const ca = Math.cos(j.tilt), sa = Math.sin(j.tilt);
  const dim = Math.min(1,
    P.alpha * (P.depthFloor + (1 - P.depthFloor) * j.depth) * (0.85 + 0.15 * Math.sin(t * 0.7 + j.phase)) * (P.ink ?? 1));
  const skirt = (u) => 0.1 + 0.05 * Math.sin(u * Math.PI * 3 + j.phase + t * 0.5);

  // ── the bell ──
  const c0 = Math.max(0, Math.floor((cx - rx - cw) / cw));
  const c1 = Math.min(cols - 1, Math.floor((cx + rx + cw) / cw));
  const r0 = Math.max(0, Math.floor((cy - ry - ch) / ch));
  const r1 = Math.min(rows - 1, Math.floor((cy + ry * 0.3 + ch) / ch));
  for (let rw = r0; rw <= r1; rw++) {
    for (let cl = c0; cl <= c1; cl++) {
      const x = cl * cw + cw / 2, y = rw * ch + ch / 2;
      const dx0 = x - cx, dy0 = y - cy;
      // Into the bell's own frame: u across (1 at the rim), v down (-1 at the apex).
      const u = (dx0 * ca + dy0 * sa) / rx;
      const v = (-dx0 * sa + dy0 * ca) / ry;
      const edge = skirt(u);
      let inside = false, rim = false;
      if (v <= 0) {
        const q = u * u + v * v;
        if (q <= 1) { inside = true; rim = q > 0.62; }
      } else if (v <= edge + 0.02 && Math.abs(u) <= 1 - v * 0.65) {
        inside = true;
        rim = v > edge - 0.05 || Math.abs(u) > 0.88 - v * 0.65;
      }
      if (!inside) continue;

      const i = rw * cols + cl;
      // Markings pinned to the body, so the pattern rides along with the bell.
      const key = hash3(Math.round(u * 6) + j.id * 17, Math.round(v * 6), j.id);
      if (rim) {
        let alpha = Math.min(1, dim * (0.95 + 0.25 * ((key * 5) % 1)));
        let glyph = key < 0.6 ? ":" : "=";
        // Now and then a glint runs round the rim.
        if (hash3(cl, rw, Math.floor(t * 1.3) + j.id) < 0.04) { glyph = "*"; alpha = 1; }
        // No tile wash: a fill shows as grid squares on a light page; the rim line carries the edge.
        put(grid, i, glyph, P.rim, alpha);
      } else {
        const q = v <= 0 ? u * u + v * v : 1;
        const ang = Math.atan2(v, u);
        // Six faint ribs running from the apex to the rim.
        const rib = Math.abs((((ang / TAU) * 6 + 0.5) % 1 + 1) % 1 - 0.5) < 0.07;
        if (q < 0.16) {
          // The gut: a bright little cluster under the apex.
          put(grid, i, key < 0.5 ? "o" : "*", P.core, Math.min(1, dim * 1.1));
        } else {
          // The bell dome: the shape carried by its rim and ribs; the dome itself is sparse dots,
          // denser on a light page where thin glyphs would otherwise vanish.
          const dot = (key * 5) % 1 < (P.dense ?? 0.12) ? "." : " ";
          const glyph = rib ? "." : dot;
          if (glyph !== " ") put(grid, i, glyph, rib ? P.core : P.bell, dim * (rib ? 0.55 : 0.34));
        }
      }
    }
  }

  // ── tentacles: five long veils from the skirt, swaying with the current ──
  const SEGS = 7;
  const strand = (u, len, alpha0, rgb) => {
    const ex = u * rx;
    const ey = skirt(u) * ry;
    const ax = cx + ex * ca - ey * sa;
    const ay = cy + ex * sa + ey * ca;
    let px = ax, py = ay;
    for (let k = 1; k <= SEGS; k++) {
      const f = k / SEGS;
      // The whole strand swings from side to side, more the further it hangs.
      const sway = (Math.sin(t * 0.9 + j.phase * 0.7 + u * 1.5 + f * 2.2) * 0.6 +
        Math.sin(t * 0.37 + j.wander + f * 1.3) * 0.4) * (R * 0.55) * f;
      const nx = ax + sway - j.vx * f * 0.6;
      const ny = ay + f * len * (1 - 0.12 * c) - j.vy * f * 0.3 + Math.sin(f * 3 + t * 0.8 + u) * R * 0.06;
      plotLine(grid, cols, rows, cw, ch, px, py, nx, ny, rgb, alpha0 * (1 - f * 0.8) + dim * 0.04);
      px = nx; py = ny;
    }
  };
  for (let s = 0; s < j.spots.length; s++) {
    const len = j.tentLen * (0.7 + 0.3 * (((s * 7919) % 10) / 10));
    strand(j.spots[s], len, dim * 0.55, P.tent);
  }
  // The oral arms are shorter, closer to the middle, and a shade brighter.
  for (let s = 0; s < j.arms.length; s++) {
    strand(j.arms[s], j.tentLen * 0.4, dim * 0.6, P.bell);
  }
}

/** Each pulse pushes a little water up past the bell. */
function wake(r, j) {
  if (j.pulse > 0.5) r.stir(j.x, j.y - j.radius * 0.5, 0.03);
}

/**
 * The jellyfish species. `count` jellies ("auto": 3–7 by pond area); sizes, pulse tempos and
 * depths are each one's own, so a group never pulses in step.
 */
export function jellyfish(config = {}) {
  const species = {
    name: "jellyfish",
    colors: COLORS,
    seed: (pond) => seed(pond, species, config),
    grow: (pond) => grow(pond, species, config),
    step,
    draw,
    wake,
  };
  return species;
}
