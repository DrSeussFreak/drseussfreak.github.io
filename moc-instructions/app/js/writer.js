// Writes edited steps back into .ldr / .mpd / .io. Part lines stay untouched except parts a
// build-check fix moved; step titles/text you changed go in as "0 !MOC TITLE/TEXT" comments.
import { layoutText } from './steplayout.js?v=20261225201945';
import { key } from './ldraw.js?v=20261225201945';

const oneLine = (s) => String(s).replace(/[\r\n]+/g, ' ');
const refLines = (body) => body.split(/\r\n|\r|\n/).map((l) => l.trim()).filter((l) => l.startsWith('1 ') || l.startsWith('11 '));

export function retoken(line, m, color) {
  const t = line.split(/\s+/); const start = t[0] === '11' ? 5 : 2;
  if (color != null && t[0] === '1') t[1] = String(color);
  if (t.length < start + 13) return line;
  const v = [m[12], m[13], m[14], m[0], m[4], m[8], m[1], m[5], m[9], m[2], m[6], m[10]];
  v.forEach((x, k) => { t[start + k] = (Math.abs(x) < 1e-9 ? 0 : x).toFixed(6); });
  return t.join(' ');
}

function sections(text) {
  const list = []; let cur = null, buf = [], sawFile = false;
  for (const line of text.split(/\r\n|\r|\n/)) {
    const t = line.replace(/^﻿/, '').trim();
    if (t.startsWith('0 FILE ')) { if (sawFile || buf.length) list.push({ name: cur, body: buf.join('\r\n') }); cur = t.slice(7).trim(); buf = []; sawFile = true; }
    else if (t.startsWith('0 NOFILE')) { list.push({ name: cur, body: buf.join('\r\n') }); cur = null; buf = []; }
    else buf.push(line);
  }
  if (buf.some((l) => l.trim())) list.push({ name: cur, body: buf.join('\r\n') });
  return { isMPD: sawFile, list };
}

function section(raw, refs, specs, moved) {
  const header = [];
  for (const line of raw.split(/\r\n|\r|\n/)) {
    const t = line.trim();
    if (t.startsWith('1 ') || t.startsWith('11 ') || t === '0 STEP' || t.startsWith('0 ROTSTEP') || t.startsWith('0 NOFILE')) break;
    if (/^0 ![A-Z]{3} (TITLE|TEXT|LAYOUT) /.test(t)) continue;
    header.push(line);
  }
  while (header.length && !header[header.length - 1].trim()) header.pop();
  const out = [...header];
  for (const s of specs) {
    for (const i of [...s.parts, ...s.subs]) if (i >= 0 && i < refs.length) out.push(moved.has(i) ? retoken(refs[i], moved.get(i).m, moved.get(i).recolored ? moved.get(i).color : null) : refs[i]);
    if (s.title) out.push('0 !MOC TITLE ' + oneLine(s.title));
    if (s.text) out.push('0 !MOC TEXT ' + oneLine(s.text));
    if (s.layout) out.push('0 !MOC LAYOUT ' + s.layout);
    out.push('0 STEP');
  }
  return out.join('\r\n');
}

export function rewrite(text, b, doc) {
  const { isMPD, list } = sections(text);
  const out = [];
  list.forEach((sec, n) => {
    const name = sec.name || b.mainName; const k = key(name);
    const mine = b.steps.filter((s) => key(s.owner) === k);
    let body = sec.body;
    if (mine.length) {
      const specs = mine.map((st) => {
        const d = doc.steps.find((x) => x.modelStep === st.id);
        return { parts: st.parts.map((p) => p.src), subs: st.subRefs || [],
          title: d && d.title !== d.autoTitle ? d.title : '', text: d && d.text !== d.autoText ? d.text : '', layout: d ? layoutText(d) : '' };
      });
      const moved = new Map(); for (const st of mine) for (const p of st.parts) if (p.edited) moved.set(p.src, p);
      body = section(sec.body, refLines(sec.body), specs, moved);
    }
    if (k === key(b.mainName)) { // says these steps are final, so reopening doesn't size them again
      body = body.split(/\r\n|\r|\n/).filter((l) => !/^\s*0 ![A-Z]{3} STEPS /.test(l)).join('\r\n').replace(/^[\r\n]+|[\r\n]+$/g, '');
      body += `\r\n0 !MOC STEPS ${b.steps.length} ${b.steps.flatMap((s) => s.parts).length}`;
    }
    if (isMPD && sec.name) out.push('0 FILE ' + sec.name, body, '0 NOFILE');
    else { if (n) out.push(''); out.push(body); }
  });
  return out.join('\r\n') + '\r\n';
}

/** Returns a Blob of the saved model, same type as the original. */
export async function saveModel(b, doc) {
  if (b.raw.zip) {
    const zip = b.raw.zip;
    // always rewrite from the text as it was loaded: part line numbers refer to it
    const main = b.raw.main;
    if (b.raw.v2orig === undefined) { const v = zip.file('modelv2.ldr'); b.raw.v2orig = v ? await v.async('string') : null; }
    zip.file('model.ldr', rewrite(main, b, doc));
    if (b.raw.v2orig) {
      const t2 = b.raw.v2orig;
      const a = sections(main).list.map((s) => refLines(s.body).length).join(), c = sections(t2).list.map((s) => refLines(s.body).length).join();
      if (a === c) zip.file('modelv2.ldr', rewrite(t2, b, doc)); else zip.remove('modelv2.ldr');
    }
    let removedLayout = false;
    if (b.structureChanged && zip.file('model.ins')) { zip.remove('model.ins'); removedLayout = true; }
    const blob = await zip.generateAsync({ type: 'blob', compression: 'DEFLATE' });
    return { blob, removedLayout };
  }
  const t = rewrite(b.raw.main, b, doc);
  return { blob: new Blob([t], { type: 'text/plain' }), removedLayout: false };
}
