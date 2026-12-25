// Search and the phone page menu. The help pages work without it.
const side = document.querySelector(".side"), narrow = matchMedia("(max-width:820px)");
const fit = () => { side.open = !narrow.matches; };
fit(); narrow.addEventListener("change", fit);

const form = document.querySelector(".search"), q = document.getElementById("q"), box = document.getElementById("results");
form.hidden = false;
let index;
const load = () => (index ??= fetch("/recipebox/help/search.json").then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
  .catch((e) => { index = undefined; throw e; }));

/** Every word must appear. Page titles count most, then headings, then text. */
function find(all, words) {
  return all.map((s) => {
    const p = s.p.toLowerCase(), h = s.h.toLowerCase(), t = s.t.toLowerCase();
    let score = 0;
    for (const w of words) {
      const n = (p.includes(w) ? (s.h ? 2 : 6) : 0) + (h.includes(w) ? 5 : 0) + (t.includes(w) ? 1 : 0);
      if (!n) return null;
      score += n;
    }
    return { s, score };
  }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 11).map((x) => x.s);
}

function marked(el, text, words) {
  const re = new RegExp(`(${words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
  text.split(re).forEach((part, i) => { if (i % 2) { const b = document.createElement("b"); b.textContent = part; el.append(b); } else el.append(part); });
}

function snippet(text, words) {
  const at = Math.max(0, Math.min(...words.map((w) => text.toLowerCase().indexOf(w)).filter((i) => i >= 0), text.length) - 40);
  if (at >= text.length - 40) return text.slice(0, 110) + (text.length > 110 ? "…" : "");
  return (at ? "…" : "") + text.slice(at, at + 110) + (at + 110 < text.length ? "…" : "");
}

async function search() {
  const typed = q.value, words = typed.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) { box.hidden = true; return; }
  let hits;
  try { hits = find(await load(), words); } catch { box.replaceChildren(message("Search couldn't load. Check your connection and try again.")); box.hidden = false; return; }
  if (q.value !== typed) return;
  box.replaceChildren(...(hits.length ? hits.map((s) => {
    const a = document.createElement("a"), small = document.createElement("small");
    a.href = s.u; marked(a, s.h ? `${s.p} › ${s.h}` : s.p, words); marked(small, snippet(s.t, words), words); a.append(small);
    return a;
  }) : [message("Nothing found. Try a different word.")]));
  box.hidden = false;
}
function message(text) { const p = document.createElement("p"); p.textContent = text; return p; }

q.addEventListener("focus", () => { load().catch(() => {}); if (q.value) search(); });
q.addEventListener("input", search);
form.addEventListener("submit", (e) => { e.preventDefault(); box.querySelector("a")?.click(); });
form.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { box.hidden = true; q.focus(); return; }
  if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
  const links = [...box.querySelectorAll("a")], i = links.indexOf(document.activeElement) + (e.key === "ArrowDown" ? 1 : -1);
  e.preventDefault(); (i < 0 ? q : links[Math.min(i, links.length - 1)])?.focus();
});
box.addEventListener("click", (e) => { if (e.target.closest("a")) box.hidden = true; });
document.addEventListener("click", (e) => { if (!form.contains(e.target)) box.hidden = true; });
