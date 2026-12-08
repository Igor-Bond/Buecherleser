// Проверка вариантов Lesen B1 на формат: node tools/check-tests.mjs [файлы js/tests/vNN.js …]
// Без аргументов проверяет все варианты из js/tests/index.js.
// --dump — вывести тексты и задания без ключей (для независимой вычитки), --key — только ключи.
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const COUNTS = [5, 5, 6, 3, 6];
function check(v, name) {
  const err = [], warn = [];
  const need = (ok, msg) => { if (!ok) err.push(msg); };
  need(/^v\d\d$/.test(v.id || ''), `id должен быть вида v07, а не «${v.id}»`);
  need(/^Variante \d+$/.test(v.title || ''), 'title должен быть «Variante N»');
  need(typeof v.about === 'string' && v.about.length > 10, 'нет about');
  need(Array.isArray(v.parts) && v.parts.length === 5, 'должно быть 5 частей');
  if (err.length) return { err, warn };
  let n = 1;
  v.parts.forEach((p, pi) => {
    const items = p.groups.flatMap(g => g.items);
    need(items.length === COUNTS[pi], `Teil ${pi + 1}: заданий ${items.length}, нужно ${COUNTS[pi]}`);
    for (const it of items) {
      need(it.n === n, `Teil ${pi + 1}: номер ${it.n}, ожидался ${n}`); n++;
      need(Array.isArray(it.opts) && Number.isInteger(it.a) && it.a >= 0 && it.a < it.opts.length, `задание ${it.n}: ответ вне вариантов`);
      need(new Set(it.opts).size === it.opts.length, `задание ${it.n}: одинаковые варианты`);
    }
    const as = items.map(it => it.a);
    if (pi === 0) for (const it of items) need(it.opts.length === 3 && it.q, `задание ${it.n}: нужно 3 варианта и вопрос`);
    if (pi === 1) {
      need(p.compact === true, 'Teil 2: нет compact');
      need(p.groups.length === 1 && (p.groups[0].html.match(/class="ad"/g) || []).length === 8, 'Teil 2: должно быть 8 объявлений');
      need(items.every(it => it.opts.length === 9), 'Teil 2: варианты должны быть AX');
      need(as.filter(a => a === 8).length === 1, 'Teil 2: ровно одна ситуация должна иметь ответ x');
      need(new Set(as).size === 5, 'Teil 2: объявления в ответах не должны повторяться');
    }
    if (pi === 2) {
      need(p.groups.length === 3 && p.groups.every(g => g.items.length === 2 && g.html), 'Teil 3: три текста по два задания');
      for (const g of p.groups) need(g.items[0]?.opts.length === 2 && g.items[1]?.opts.length === 3, 'Teil 3: сначала richtig/falsch, затем a/b/c');
      const rf = p.groups.map(g => g.items[0]?.a);
      if (new Set(rf).size === 1) warn.push('Teil 3: все ответы richtig/falsch одинаковые');
    }
    if (pi === 3) {
      need(items.every(it => it.opts.length === 2), 'Teil 4: только richtig/falsch');
      if (new Set(as).size === 1) warn.push('Teil 4: все ответы одинаковые');
    }
    if (pi === 4) {
      need(p.gaps === true, 'Teil 5: нет gaps');
      for (const it of items) need(it.opts.length === 3 && p.groups[0].html.includes(`(${it.n})`), `задание ${it.n}: нет пропуска в тексте или не 3 варианта`);
    }
    if ((pi === 0 || pi === 4) && new Set(as).size === 1) warn.push(`Teil ${pi + 1}: все ответы на одной букве`);
    if (pi === 0 || pi === 4) { const c = [0, 1, 2].map(k => as.filter(a => a === k).length); if (Math.max(...c) >= as.length - 1) warn.push(`Teil ${pi + 1}: ответы распределены неравномерно (${c.join('/')})`); }
  });
  return { err, warn };
}

const args = process.argv.slice(2), flags = args.filter(a => a.startsWith('--')), files = args.filter(a => !a.startsWith('--'));
let variants;
if (files.length) variants = await Promise.all(files.map(async f => [f, (await import(pathToFileURL(resolve(f)).href)).default]));
else { const T = await import('../js/tests/index.js'); variants = [...T.LESEN_B1.variants, ...T.LESEN_B1_2.variants, ...T.LESEN_B1_3.variants, ...T.LESEN_L1.variants, ...T.LESEN_L2.variants, ...T.LESEN_L3.variants].map(v => [v.id, v]); }
if (flags.includes('--dump') || flags.includes('--key')) {
  const text = h => (h || '').replace(/<br\s*\/?>/g, '\n').replace(/<\/(p|div|h\d|li)>/g, '\n').replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\n{2,}/g, '\n').trim();
  for (const [, v] of variants) {
    if (flags.includes('--key')) { console.log(v.id + ' ' + v.parts.flatMap(p => p.groups.flatMap(g => g.items)).map(it => it.n + ':' + it.a).join(' ')); continue; }
    console.log('===== ' + v.id);
    v.parts.forEach((p, pi) => {
      console.log('\n--- Teil ' + (pi + 1) + ' — ' + text(p.instr));
      for (const g of p.groups) {
        if (g.html) console.log(text(g.html) + '\n');
        for (const it of g.items) console.log(it.n + '. ' + text(it.q) + '   [' + (it.opts.length === 9 ? 'a–h oder x' : it.opts.map((o, k) => it.opts.length === 2 ? text(o) : 'abc'[k] + ') ' + text(o)).join(' | ')) + ']');
      }
    });
  }
  process.exit(0);
}

let bad = 0;
const ids = new Set();
for (const [name, v] of variants) {
  const { err, warn } = v ? check(v, name) : { err: ['нет export default'], warn: [] };
  if (v && ids.has(v.id)) err.push('повтор id ' + v.id);
  if (v) ids.add(v.id);
  console.log(`${err.length ? 'ОШИБКА' : 'ok    '} ${name}${v ? ' — ' + v.title : ''}`);
  for (const e of err) console.log('   ✗ ' + e);
  for (const w of warn) console.log('   ! ' + w);
  if (err.length) bad++;
}
console.log(bad ? `Вариантов с ошибками: ${bad}` : `Все варианты в порядке: ${variants.length}`);
process.exit(bad ? 1 : 0);
