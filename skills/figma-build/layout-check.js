// ===== Layout check — read-only. Paste as a whole use_figma script; returns { ok, errors, warnings }. =====
// Rules: layout.md. Errors must be zero before anything is "done"; warnings get fixed or explained.
// Set the four lists to the project's page names (its AGENTS.md lists them). Divider pages (only dashes) are skipped.
const DOC_PAGES = ['Cover', 'Read me'];   // document pages: exactly one frame at (0, 0), nothing else
const COMPONENT_PAGES = ['Components'];   // group sections may wrap component sections (one level)
const NOTES_PAGES = ['Screens'];          // every frame needs a `Notes · <frame>` card
const SKIP_PAGES = [];                    // anything else exempt (should stay empty)
const PAD = 40;                           // min clearance between a node and its section's edge
const GAP = 40;                           // min clearance between siblings (closer = warning)
const BUDGET = 60000;                     // page size budget on both axes (Figma stops rendering further out)

const errors = [], warnings = [];
const bb = n => n.absoluteBoundingBox;
const hit = (a, b, g = 0) =>
  a.x < b.x + b.width + g && b.x < a.x + a.width + g && a.y < b.y + b.height + g && b.y < a.y + a.height + g;
const within = (i, o, p) =>
  i.x >= o.x + p && i.y >= o.y + p && i.x + i.width <= o.x + o.width - p && i.y + i.height <= o.y + o.height - p;
const where = (page, n) => `${page.name} › ${n.parent && n.parent.type === 'SECTION' ? n.parent.name + ' › ' : ''}${n.name}`;

function pairs(page, nodes, label) {
  for (let i = 0; i < nodes.length; i++)
    for (let j = i + 1; j < nodes.length; j++) {
      const a = bb(nodes[i]), b = bb(nodes[j]);
      if (!a || !b) continue;
      // Labels (text, `Row · …`) sit close to what they label on purpose — only overlap counts for them.
      const isLabel = n => n.type === 'TEXT' || /^(Row|rij) · /.test(n.name);
      if (hit(a, b)) errors.push(`${label} overlap: "${where(page, nodes[i])}" × "${nodes[j].name}"`);
      else if (!isLabel(nodes[i]) && !isLabel(nodes[j]) && hit(a, b, GAP)) warnings.push(`${label} closer than ${GAP}px: "${where(page, nodes[i])}" × "${nodes[j].name}"`);
    }
}

for (const page of figma.root.children) {
  if (SKIP_PAGES.includes(page.name)) continue;
  await page.loadAsync();
  const top = page.children.filter(n => n.visible);
  for (const n of top) { const b = bb(n); if (b && (b.x < -100 || b.y < -100 || b.x + b.width > BUDGET || b.y + b.height > BUDGET))
    errors.push(`Outside the ${BUDGET} px page budget: "${page.name} › ${n.name}" — split the page by topic`); }

  // Divider pages: empty
  if (/^[-–—\s]+$/.test(page.name)) {
    if (top.length) errors.push(`Divider page not empty: "${page.name}" (${top.length} nodes)`);
    continue;
  }
  // Document pages: exactly one frame at (0, 0)
  if (DOC_PAGES.includes(page.name)) {
    if (top.length !== 1 || top[0].type !== 'FRAME')
      errors.push(`Document page must hold exactly one frame: "${page.name}" has ${top.map(n => n.type + ':' + n.name).join(', ') || 'nothing'}`);
    else if (Math.round(top[0].x) !== 0 || Math.round(top[0].y) !== 0)
      warnings.push(`Document frame not at (0, 0): "${page.name} › ${top[0].name}"`);
    continue;
  }

  // Canvas pages: only sections
  for (const n of top) if (n.type !== 'SECTION') errors.push(`Loose on canvas (not in a section): "${page.name} › ${n.name}" (${n.type})`);
  const sections = top.filter(n => n.type === 'SECTION');
  const isComp = COMPONENT_PAGES.includes(page.name);
  pairs(page, sections, 'Section');
  for (const s of sections) if (Math.round(s.x) !== 0) warnings.push(`Section not at x = 0: "${page.name} › ${s.name}" (x = ${Math.round(s.x)})`);

  // On component pages a group section may wrap component sections (one level); check those too.
  const checkSection = (s, depth) => {
    const kids = s.children.filter(n => n.visible);
    const sb = bb(s);
    for (const k of kids) if (k.type === 'SECTION' && (!isComp || depth > 0)) errors.push(`Nested section: "${where(page, k)}"`);
    for (const k of kids) {
      const kb = bb(k); if (!kb) continue;
      if (!within(kb, sb, 0)) errors.push(`Sticks out of its section: "${where(page, k)}"`);
      else if (!within(kb, sb, PAD)) warnings.push(`Less than ${PAD}px from section edge: "${where(page, k)}"`);
    }
    pairs(page, kids, 'Frame');
    if (!kids.some(k => k.name === 'Header')) warnings.push(`No Header in section: "${page.name} › ${s.name}"`);
    if (NOTES_PAGES.includes(page.name)) {
      const names = new Set(kids.map(k => k.name));
      for (const k of kids) {
        if (k.type !== 'FRAME' && k.type !== 'INSTANCE') continue;
        if (k.name === 'Header' || k.name.startsWith('Notes · ') || /^(Row|rij) · /.test(k.name)) continue;
        if (!names.has(`Notes · ${k.name}`)) warnings.push(`No notes card: "${where(page, k)}"`);
      }
    }
    for (const k of kids) if (/^(Frame|Group|Rectangle|Text|Section|Ellipse|Vector|Slice)( \d+)?$/.test(k.name))
      warnings.push(`Default name: "${where(page, k)}"`);
    if (isComp && depth === 0) for (const k of kids) if (k.type === 'SECTION') checkSection(k, 1);
  };
  for (const s of sections) checkSection(s, 0);
}
return { ok: errors.length === 0, errors, warnings, counts: { errors: errors.length, warnings: warnings.length } };
