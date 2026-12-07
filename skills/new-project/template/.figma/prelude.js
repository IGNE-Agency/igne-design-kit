// ===== <Product> prelude — paste VERBATIM at the top of EVERY use_figma script =====
// File key: <file key> · page IDs in ledger.json. <Code-led: mirrors <repo>/<token path> | Figma-led: the file is the system>.
// Fill in the CONFIG block once per product (new-project skill), then test with a read-only script.
// ---- CONFIG -----------------------------------------------------------------------------------------
const PAGE_ID = '<page id>';                 // set per script — one page switch per script
const COLLECTIONS = {                        // prefix → the file's variable collection name
  'sys:': 'Sys · Color',                     //   colour roles (design with these only)
  'scale:': 'Sys · Scale',                   //   units, radii
  'ref:': 'Ref',                             //   hidden ramps (never bind to these)
};
const COLOR_MODE = 'Light';                  // mode used for new sections and resolved paint bases
const FONTS = [['Inter', 'Regular'], ['Inter', 'Medium'], ['Inter', 'Bold']];   // what the text styles use
const HEADER = { title: 'headline/medium', desc: 'body/medium', meta: 'label/medium',   // text styles
                 ink: 'color/text', muted: 'color/text-muted', dim: 'color/text-dim' };  // colour roles
const SURFACE = { group: 'color/bg', component: 'color/surface-lowest', set: 'color/surface' };
// -----------------------------------------------------------------------------------------------------

const page = await figma.getNodeByIdAsync(PAGE_ID);
await figma.setCurrentPageAsync(page);
const COLLS = await figma.variables.getLocalVariableCollectionsAsync();
const collByName = Object.fromEntries(COLLS.map(c => [c.name, c]));
const SYS_COLL = collByName[COLLECTIONS['sys:']];
if (!SYS_COLL) throw new Error('No collection ' + COLLECTIONS['sys:'] + ' — have: ' + COLLS.map(c => c.name).join(', '));
const MODE = (SYS_COLL.modes.find(m => m.name === COLOR_MODE) || SYS_COLL.modes[0]).modeId;
const V = {};
for (const v of await figma.variables.getLocalVariablesAsync())
  for (const [prefix, name] of Object.entries(COLLECTIONS))
    if (collByName[name] && v.variableCollectionId === collByName[name].id) V[prefix + v.name] = v;
const TS = {}; for (const s of await figma.getLocalTextStylesAsync()) TS[s.name] = s;
const ES = {}; for (const s of await figma.getLocalEffectStylesAsync()) ES[s.name] = s;
await Promise.all(FONTS.map(([family, style]) => figma.loadFontAsync({ family, style })));

// P('color/surface') → SOLID paint bound to a Sys colour variable (never raw hex, never Ref).
// The base colour is the variable's resolved value: a placeholder base can render stale (gotchas.md).
const byId = id => Object.values(V).find(x => x.id === id);
const resolve = v => { let val = v.valuesByMode[MODE] ?? Object.values(v.valuesByMode)[0]; let g = 0;
  while (val && val.type === 'VARIABLE_ALIAS' && g++ < 5) { const t = byId(val.id); val = t.valuesByMode[MODE] ?? Object.values(t.valuesByMode)[0]; }
  return { r: val.r, g: val.g, b: val.b }; };
const P = key => { const v = V['sys:' + key]; if (!v) throw new Error('No colour variable ' + key);
  return figma.variables.setBoundVariableForPaint({ type: 'SOLID', color: resolve(v) }, 'color', v); };
// S('unit/4') → the scale variable; bindAll(node, PADS, 'unit/4'); bindAll(node, RADII, 'unit/2')
const S = key => { const v = V['scale:' + key]; if (!v) throw new Error('No scale variable ' + key); return v; };
const bindAll = (n, props, key) => props.forEach(p => n.setBoundVariable(p, S(key)));
const RADII = ['topLeftRadius', 'topRightRadius', 'bottomLeftRadius', 'bottomRightRadius'];
const PADS = ['paddingTop', 'paddingBottom', 'paddingLeft', 'paddingRight'];
const PADX = ['paddingLeft', 'paddingRight'], PADY = ['paddingTop', 'paddingBottom'];

// txt(parent, 'Opslaan', 'label/large', 'color/on-primary', width?) — style applied, colour bound
async function txt(parent, chars, style, colorKey, width) {
  const st = TS[style]; if (!st) throw new Error('No text style ' + style);
  const t = figma.createText(); t.fontName = st.fontName; t.characters = chars;
  parent.appendChild(t); await t.setTextStyleIdAsync(st.id); t.fills = [P(colorKey)];
  if (width) { t.resize(width, t.height); t.textAutoResize = 'HEIGHT'; }
  t.name = chars.split('\n')[0].slice(0, 40);
  return t;
}

// Sections (figma-build/layout.md). Header = vertical auto-layout named 'Header' at (80, 80).
async function makeHeader(title, desc, meta) {
  const h = figma.createAutoLayout('VERTICAL', { name: 'Header', itemSpacing: 8, fills: [] });
  await txt(h, title, HEADER.title, HEADER.ink);
  if (desc) await txt(h, desc, HEADER.desc, HEADER.muted, 720);
  if (meta) await txt(h, meta, HEADER.meta, HEADER.dim, 720);   // status, brief link, § refs, code path
  return h;
}
function styleSection(s, fillKey = SURFACE.component) {
  s.fills = [P(fillKey)]; s.strokes = []; s.setExplicitVariableModeForCollection(SYS_COLL, MODE); }
// section(page, 'Checkout v2', y, desc, meta) — idempotent by name: removes and recreates its own section
async function section(parent, name, y, desc, meta) {
  const prev = parent.children.find(n => n.type === 'SECTION' && n.name === name); if (prev) prev.remove();
  const s = figma.createSection(); s.name = name; parent.appendChild(s); s.x = 0; s.y = y; styleSection(s);
  const h = await makeHeader(name, desc, meta); s.appendChild(h); h.x = 80; h.y = 80;
  return { s, h };
}
// Row label 24 px above a row's first item
async function rowLabel(s, label, x, y) { const t = await txt(s, label, HEADER.meta, HEADER.muted); t.name = 'Row · ' + label; t.x = x; t.y = y - 24 - t.height; return t; }
// Fit a section around its children (+80 padding)
function fit(s) { let mx = 0, my = 0; for (const n of s.children) { mx = Math.max(mx, n.x + n.width); my = Math.max(my, n.y + n.height); } s.resizeWithoutConstraints(Math.ceil(mx + 80), Math.ceil(my + 80)); }
// ===== end prelude =====
