// ===== Copy check — read-only. Paste as a whole use_figma script; returns { frames, flags, summary }. =====
// Rules: SKILL.md and smells.md (next to this file). The string list is the point: read it without the layout.
// Flags are the mechanical smells only — leakage and saying-it-twice need reading. A flag is a question, not a verdict.
const PAGE_ID = '';                // the page the nodes are on (page context resets on every call)
const NODE_IDS = [];               // frames and/or sections to check; a section checks each frame in it
const SKIP_NAMES = /^(Notes|Header|Row|rij|Notities|Kop) ·|^(Header|Kop)$/;   // canvas furniture, not product copy
const MAX_BYTES = 60000;           // return budget; over it, strings are trimmed per frame and it says so

// --- word lists: extend per product, keep them lower-case ---
const HYPE = ['naadloos', 'naadloze', 'moeiteloos', 'moeiteloze', 'krachtig', 'krachtige', 'intuïtief', 'intuïtieve',
  'slim', 'slimme', 'slimmer', 'ontdek', 'ervaar', 'alles-in-één', 'in één oogopslag', 'next level', 'revolutionair',
  'ongekend', 'magisch', 'supersnel', 'razendsnel', 'haal meer uit', 'naar een hoger niveau',
  'seamless', 'seamlessly', 'effortless', 'effortlessly', 'powerful', 'intuitive', 'unlock', 'unleash', 'supercharge',
  'elevate', 'empower', 'streamline', 'transform', 'cutting-edge', 'next-generation', 'all-in-one', 'at a glance'];
const CHAT = ['oeps', 'helaas', 'top!', 'gelukt!', 'hoera', 'even geduld', 'geen zorgen', 'whoops', 'oops', 'uh oh',
  'awesome', 'yay', 'no worries'];
const VAGUE = ['er is iets misgegaan', 'er ging iets mis', 'er is een fout opgetreden', 'ongeldige invoer', 'klik hier',
  'meer info', 'weet je het zeker', 'weet u het zeker', 'something went wrong', 'an error occurred', 'invalid input',
  'click here', 'learn more', 'are you sure'];
const TRANSLATED = ['succesvol', 'alsjeblieft', 'gelieve', 'successfully', 'please'];
const PLACEHOLDER = /^(lorem ipsum.*|label|text|title|heading|button|placeholder|tekst|titel|knop|naam|name|value|waarde)$/i;
const AI_WORDS = /(^|[^\p{L}])(ai|a\.i\.|kunstmatige intelligentie)([^\p{L}]|$)/iu;

const has = (s, list) => list.filter(w => new RegExp(`(^|[^\\p{L}])${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^\\p{L}]|$)`, 'iu').test(s));

function lint(s, node) {
  const out = [];
  const t = s.trim();
  if (!t) return out;
  if (PLACEHOLDER.test(t)) out.push('leftover placeholder text');
  if (/\p{Extended_Pictographic}/u.test(t)) out.push('emoji / pictograph (smell 7)');
  if (/!/.test(t)) out.push('exclamation mark (smell 7)');
  const eyebrow = /^\s*(\/\/|\d{1,2}\s*[—–/|]\s+\p{L})/u.test(t);
  if (eyebrow) out.push('eyebrow pattern: "//" or "01 —" (smell 5)');
  else if (/\s[—–]\s/.test(t) && !/\d\s[—–]\s\d/.test(t)) out.push('dash as a pause (smell 7)');
  const letters = t.replace(/[^\p{L}]/gu, '');
  const upper = node && node.textCase === 'UPPER';
  if (upper || (letters.length >= 6 && t === t.toUpperCase() && /\s/.test(t) && !/\d/.test(t))) out.push('all caps (smell 5 / 7)');
  // Title Case: 3+ words, every word of 4+ letters capitalised.
  const words = t.split(/\s+/).filter(w => /^\p{L}{4,}$/u.test(w));
  if (!upper && words.length >= 3 && words.every(w => /^\p{Lu}\p{Ll}+$/u.test(w))) out.push('Title Case — use sentence case (smell 11)');
  for (const w of has(t, HYPE)) out.push(`marketing word "${w}" (smell 2)`);
  for (const w of has(t, CHAT)) out.push(`chatty "${w}" (smell 9)`);
  for (const w of has(t, VAGUE)) out.push(`vague "${w}" (smell 10)`);
  for (const w of has(t, TRANSLATED)) out.push(`translated English "${w}" (smell 11)`);
  if (AI_WORDS.test(t)) out.push('names AI — present it as an ordinary suggestion (ui-craft/tells.md)');
  return out;
}

if (!PAGE_ID || !NODE_IDS.length) return { error: 'Set PAGE_ID and NODE_IDS at the top of the script.' };
const page = await figma.getNodeByIdAsync(PAGE_ID);
if (!page || page.type !== 'PAGE') return { error: `Page not found: ${PAGE_ID}` };
await figma.setCurrentPageAsync(page);

const targets = [], missing = [];
for (const id of NODE_IDS) {
  const n = await figma.getNodeByIdAsync(id);
  if (!n) { missing.push(id); continue; }
  if (n.type === 'SECTION') {
    for (const c of n.children) if ('findAllWithCriteria' in c && c.visible && !SKIP_NAMES.test(c.name)) targets.push(c);
  } else if ('findAllWithCriteria' in n) targets.push(n);
  else missing.push(`${id} (${n.type}: not a frame or section)`);
}

// A text node counts when it and every ancestor up to the target are visible and none is canvas furniture.
const shown = (n, root) => { for (let p = n; p && p !== root.parent; p = p.parent) { if (p.visible === false) return false; if (p !== root && SKIP_NAMES.test(p.name)) return false; } return true; };

const frames = [], flags = [];
const je = new Set(), u = new Set();
for (const root of targets) {
  const seen = new Map();
  for (const n of root.findAllWithCriteria({ types: ['TEXT'] })) {
    if (!shown(n, root)) continue;
    const s = n.characters.replace(/\s+/g, ' ').trim();
    if (!s) continue;
    if (!seen.has(s)) seen.set(s, { count: 0, node: n });
    seen.get(s).count++;
  }
  const strings = [];
  for (const [s, { count, node }] of seen) {
    strings.push(count > 1 ? `${s}  ×${count}` : s);
    for (const f of lint(s, node)) flags.push({ frame: root.name, text: s.length > 120 ? s.slice(0, 117) + '…' : s, flag: f });
    if (/(^|[^\p{L}])(je|jij|jou|jouw)([^\p{L}]|$)/iu.test(s)) je.add(root.name);
    if (/(^|[^\p{L}])(u|uw)([^\p{L}]|$)/u.test(s)) u.add(root.name);
  }
  frames.push({ frame: root.name, id: root.id, count: strings.length, strings });
}
if (je.size && u.size) flags.push({ frame: '(across frames)', text: `je: ${[...je].slice(0, 5).join(' · ')} | u: ${[...u].slice(0, 5).join(' · ')}`, flag: '"je" and "u" both used — pick one per product' });

const result = { summary: { frames: frames.length, strings: frames.reduce((a, f) => a + f.count, 0), flags: flags.length, missing }, flags, frames };
// Stay inside the return budget — say what was trimmed, never drop silently. Flags always come back whole.
let trimmed = 0;
while (JSON.stringify(result).length > MAX_BYTES) {
  const big = frames.filter(f => f.strings.length > 10).sort((a, b) => b.strings.length - a.strings.length)[0];
  if (!big) break;
  big.strings = big.strings.slice(0, Math.max(10, Math.floor(big.strings.length / 2)));
  big.trimmed = `showing ${big.strings.length} of ${big.count} — re-run with only this frame's ID for the rest`;
  trimmed++;
}
if (trimmed) result.summary.trimmed = `${trimmed} trim step(s): some frames list only part of their strings`;
return result;
