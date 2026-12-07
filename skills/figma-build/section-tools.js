// ===== Section tools — paste into a use_figma script after a project header prelude. =====
// Rules: layout.md.
// The prelude must define:
//   async function makeHeader(title, desc)  → an UNPARENTED vertical auto-layout frame named 'Header'
//   function styleSection(section)          → fill + explicit variable mode (Figma-led files: always set the mode)
// Header recipe: the product's heading and body text styles and its text colour roles (see the prelude's HEADER).
// If the heading font can't be loaded: write the text in a loadable font, then apply the text style last (gotchas.md).
const PAD = 80, ROWGAP = 80, STACK = 400;

const absPos = n => ({ x: n.absoluteTransform[0][2], y: n.absoluteTransform[1][2] });
function boundsOf(nodes) {
  let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
  for (const n of nodes) { const b = n.absoluteBoundingBox; if (!b) continue;
    x1 = Math.min(x1, b.x); y1 = Math.min(y1, b.y); x2 = Math.max(x2, b.x + b.width); y2 = Math.max(y2, b.y + b.height); }
  return { x: x1, y: y1, width: x2 - x1, height: y2 - y1 };
}

// Reparent without moving on screen. Nodes that can't be reparented (unloadable fonts in instances —
// see gotchas.md) are recorded in `stuck` and left where they are; `stack` moves them along.
const stuck = [];
function adopt(parent, n) {
  const a = absPos(n);
  try { parent.appendChild(n); } catch (e) { stuck.push({ n, s: parent }); return false; }
  const b = absPos(n); n.x += a.x - b.x; n.y += a.y - b.y; return true;
}

// Wrap loose top-level nodes in a new section, in place. Header space is reserved above the content,
// so nothing inside moves — a stuck node still lands in its slot.
async function wrap(page, nodes, name, desc) {
  const h = await makeHeader(name, desc); const b = boundsOf(nodes);
  const s = figma.createSection(); page.appendChild(s); s.name = name; styleSection(s);
  s.x = Math.round(b.x - PAD); s.y = Math.round(b.y - PAD - h.height - ROWGAP);
  s.resizeWithoutConstraints(Math.ceil(Math.max(b.width, h.width) + 2 * PAD), Math.ceil(b.height + h.height + ROWGAP + 2 * PAD));
  s.appendChild(h); h.x = PAD; h.y = PAD;
  for (const n of nodes) adopt(s, n);
  return s;
}

// Header into an existing section: the section grows up/left, content stays put on screen.
async function addHeader(s, title, desc) {
  if (s.children.some(k => k.name === 'Header')) return s;
  const kids = [...s.children]; const h = await makeHeader(title, desc);
  if (!kids.length) { s.appendChild(h); h.x = PAD; h.y = PAD; s.resizeWithoutConstraints(Math.ceil(h.width + 2 * PAD), Math.ceil(h.height + 2 * PAD)); return s; }
  const sb = s.absoluteBoundingBox, b = boundsOf(kids);
  const need = PAD + h.height + ROWGAP - (b.y - sb.y), left = PAD - (b.x - sb.x);
  if (need > 0) { s.y -= need; for (const k of kids) k.y += need; }
  if (left > 0) { s.x -= left; for (const k of kids) k.x += left; }
  s.appendChild(h); h.x = PAD; h.y = PAD;
  const b2 = boundsOf(s.children), sb2 = s.absoluteBoundingBox;
  s.resizeWithoutConstraints(Math.ceil(Math.max(sb2.width, b2.x - sb2.x + b2.width + PAD)), Math.ceil(Math.max(sb2.height, b2.y - sb2.y + b2.height + PAD)));
  return s;
}

// Move a nested section out to the page, in place.
function unnest(page, inner) { adopt(page, inner); return inner; }

// Push overlapping children down below what they overlap; keeps columns. Only for sections that overlap.
const ov = (a, c, g) => a.x < c.x + c.width + g && c.x < a.x + a.width + g && a.y < c.y + c.height + g && c.y < a.y + a.height + g;
const hasOverlap = s => { const k = s.children; for (let i = 0; i < k.length; i++) for (let j = i + 1; j < k.length; j++) if (ov(k[i], k[j], 0)) return true; return false; };
function declutter(s, gap = 80) {
  const kids = [...s.children].sort((a, b) => a.y - b.y || a.x - b.x), placed = [];
  for (const k of kids) { let moved = true, guard = 0;
    while (moved && guard++ < 500) { moved = false; for (const p of placed) if (ov(k, p, 0)) { k.y = p.y + p.height + gap; moved = true; } }
    placed.push(k); }
}
// Re-space each column (same x) so frames sit `gap` apart vertically.
function respaceColumns(s, gap = 80) {
  const cols = {};
  for (const k of s.children) { if (k.name === 'Header' || k.type === 'TEXT') continue; (cols[Math.round(k.x)] ||= []).push(k); }
  for (const col of Object.values(cols)) { col.sort((a, b) => a.y - b.y);
    for (let i = 1; i < col.length; i++) { const p = col[i - 1]; if (col[i].y < p.y + p.height + gap) col[i].y = p.y + p.height + gap; } }
}

// Stack sections in one column at x = 0, `STACK` apart; stuck nodes move with their section.
// Layer order = canvas order (the panel shows the last child on top). A section holding unloadable
// fonts may refuse to be reordered — that's logged, not fatal.
const reorderFail = [];
function stack(page, sections, y = 0) {
  for (const s of sections) { const ox = s.x, oy = s.y; s.x = 0; s.y = y; y += s.height + STACK;
    for (const st of stuck.filter(t => t.s === s)) { st.n.x += s.x - ox; st.n.y += s.y - oy; } }
  for (const s of [...sections].reverse()) { try { page.appendChild(s); } catch (e) { reorderFail.push(s.name); } }
  return y;
}

// Cluster loose nodes: nodes whose bounds come within `gap` of each other end up together.
function clusters(nodes, gap = 300) {
  const g = nodes.map(n => [n]); let m = true;
  while (m) { m = false;
    outer: for (let i = 0; i < g.length; i++) for (let j = i + 1; j < g.length; j++) {
      const a = boundsOf(g[i]), b = boundsOf(g[j]);
      if (a.x < b.x + b.width + gap && b.x < a.x + a.width + gap && a.y < b.y + b.height + gap && b.y < a.y + a.height + gap) {
        g[i] = g[i].concat(g[j]); g.splice(j, 1); m = true; break outer; } } }
  return g.sort((a, b) => boundsOf(a).y - boundsOf(b).y || boundsOf(a).x - boundsOf(b).x);
}
// Pull far-apart clusters of one subject together before wrapping: stacked under the first, left-aligned.
function compact(nodes, gap = 160) {
  const cs = clusters(nodes, 300); if (cs.length < 2) return;
  const b0 = boundsOf(cs[0]); let y = b0.y + b0.height + gap;
  for (const c of cs.slice(1)) { const b = boundsOf(c); const dx = b0.x - b.x, dy = y - b.y; for (const n of c) { n.x += dx; n.y += dy; } y += b.height + gap; }
}
// Grouping loose nodes by subject: when proximity isn't enough (a long flat grid), match on names —
// `const GROUPS = [[sectionName, n => predicate, headerDesc], …]`, first match wins, report leftovers.
