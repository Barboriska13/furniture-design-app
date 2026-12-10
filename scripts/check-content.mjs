// Validates lesson files: answers in range, timeline answers match items, known chair drawings, links are https.
import fs from 'node:fs';
import path from 'node:path';

const CHAIRS = new Set(['egypt', 'klismos', 'throne', 'windsor', 'chippendale']);
const root = 'content/section-01-furniture-design';
const meta = JSON.parse(fs.readFileSync(path.join(root, 'section.json'), 'utf8'));
let errors = 0;
const fail = (where, msg) => { errors++; console.error(`✗ ${where}: ${msg}`); };
const checkLinks = (where, links = []) => links.forEach((l) => { if (!/^https:\/\//.test(l.url)) fail(where, `bad url ${l.url}`); });

for (const u of meta.units) {
  for (const name of u.lessons) {
    const file = path.join(root, u.folder, `${name}.json`);
    const where = path.relative('.', file);
    if (!fs.existsSync(file)) { fail(where, 'missing'); continue; }
    const l = JSON.parse(fs.readFileSync(file, 'utf8'));
    if (l.reward && !CHAIRS.has(l.reward.id)) fail(where, `unknown reward ${l.reward.id}`);
    l.learn.forEach((c, i) => {
      if (c.image && !CHAIRS.has(c.image)) fail(`${where} card ${i}`, `unknown image ${c.image}`);
      checkLinks(`${where} card ${i}`, c.learn_more);
    });
    l.practice.forEach((ex, i) => {
      const w = `${where} exercise ${i}`;
      checkLinks(w, ex.learn_more);
      if (ex.type === 'choice') {
        if (!(ex.answer >= 0 && ex.answer < ex.options.length)) fail(w, 'answer out of range');
        if (ex.imageOptions) ex.options.forEach((o) => CHAIRS.has(o) || fail(w, `unknown image ${o}`));
      } else if (ex.type === 'true_false') {
        if (typeof ex.answer !== 'boolean') fail(w, 'answer must be true or false');
      } else if (ex.type === 'match') {
        if (!ex.pairs?.length || ex.pairs.some((p) => p.length !== 2)) fail(w, 'pairs must be [left, right]');
      } else if (ex.type === 'timeline') {
        const ids = ex.items.map((it) => it.id).sort().join();
        if ([...ex.answer].sort().join() !== ids) fail(w, 'answer must list every item once');
        ex.items.forEach((it) => CHAIRS.has(it.id) || fail(w, `unknown image ${it.id}`));
      } else fail(w, `unknown type ${ex.type}`);
    });
    console.log(`✓ ${where}: ${l.learn.length} cards, ${l.practice.length} exercises`);
  }
}
if (errors) { console.error(`${errors} problem(s)`); process.exit(1); }
