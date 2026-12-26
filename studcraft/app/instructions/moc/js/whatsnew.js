// The "what's new" card shown once after an update, in the Android app (the Mac app reads the same whatsnew.json;
// the website doesn't show it). For every release: add an entry at the top of whatsnew.json, in plain words, most
// useful first. The builds stop if the newest entry doesn't match the version being built.
const SEEN = 'whatsnew.seen';
// decided as the app loads, before it saves anything: a new user has nothing to catch up on
const firstRun = typeof localStorage !== 'undefined' && localStorage.length === 0;

export const newer = (a, b) => { const x = a.split('.').map(Number), y = b.split('.').map(Number); for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0); return false; };

/** The updates to show on opening: all since the last one seen, or the latest three when none was ever recorded. */
export function unseen(list, seen, isNew) {
  if (!seen) return isNew ? [] : list.slice(0, 3);
  return list.filter((r) => newer(r.version, seen));
}

async function updates() {
  const all = await (await fetch('whatsnew.json')).json();
  return all.filter((r) => r.android).map((r) => ({ version: r.android, items: r.items }));
}

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

function show(list, all) {
  const dlg = document.querySelector('#whatsNew'), openedAt = Date.now();
  const draw = (rs) => {
    dlg.innerHTML = `<div class="wn"><h2 id="wnTitle">What\u2019s new</h2><div class="wnlist">${rs.map((r) => `<h3>Update ${esc(r.version)}</h3><ul>${r.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`).join('')}</div>
      <button type="button" class="gold big" id="wnOk">Got it</button>${rs.length < all.length ? '<button type="button" class="link" id="wnAll">All updates</button>' : ''}</div>`;
  };
  draw(list);
  dlg.onclick = (e) => {
    if (e.target.id === 'wnAll') { draw(all); dlg.scrollTop = 0; dlg.querySelector('#wnOk').focus(); return; }
    // a tap meant for the screen underneath must not close the card before it is seen
    if ((e.target === dlg || e.target.id === 'wnOk') && Date.now() - openedAt > 350) dlg.close();
  };
  // the phone's Back button closes the card, not the app
  history.pushState({ card: true }, '');
  const back = () => dlg.close();
  addEventListener('popstate', back, { once: true });
  dlg.onclose = () => { removeEventListener('popstate', back); if (history.state?.card) history.back(); try { localStorage.setItem(SEEN, all[0].version); } catch { /* storage full: it may show again */ } };
  dlg.showModal();
}

export async function showAllUpdates() { const all = await updates(); show(all, all); }

export async function showAfterUpdate() {
  if (!window.AndroidBridge) return;
  try {
    const all = await updates(), list = unseen(all, localStorage.getItem(SEEN), firstRun);
    if (list.length) show(list, all); else localStorage.setItem(SEEN, all[0].version);
  } catch (e) { console.error(e); }
}
