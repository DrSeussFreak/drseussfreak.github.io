// The MOC Instructions edition: the license, the Buy screen and the free version's line on exported pages.
// Only web-deploy.sh puts this in, in place of web/js/edition.js. Apps that copy web/ never get it.
import { license, loadLicense, useKey, forgetLicense, locked, platformWords, keyText, thisPlatform, stampFree, LICENSE, PLATFORMS } from './license.js?v=20270101142724';
import { hasStore, quote, checkout, waitForKey, restore, dollars } from './store.js?v=20270101142724';

export const stampPages = stampFree;
export const loadEdition = loadLicense;
/** Once the app is sold, the free version still exports: every page carries a small line until a license is added. */
export const exportNote = () => (locked() ? ' Free version: every page carries a small line. A license removes it (Settings).' : '');

let buying = null; // the checkout being waited for; a newer one, or a pasted key, replaces it
let page = null; // the app's own helpers
/** Draws the License part of Settings. */
export function editionSettings(p) { page = p; const spot = p.$('#edition'); if (!spot) return; spot.id = 'licenseBox'; renderLicense(); }
function renderLicense(problem = '') {
  const { $, esc, status, openExternal } = page;
  const box = $('#licenseBox'), l = license(); if (!box) return;
  // the website shows it only once the app is sold
  box.hidden = !window.AndroidBridge && !LICENSE.required; if (box.hidden) return;
  const owned = l ? l.on : [], all = owned.includes('all'), here = thisPlatform();
  const shop = hasStore() && !all ? `<p class="sub"><b>${l ? 'Add more platforms' : 'Buy a license'}</b></p>
    <div class="ticks">${Object.entries(PLATFORMS).map(([k, n]) => `<label><input type="checkbox" class="shopOn" value="${k}" ${owned.includes(k) ? 'checked disabled' : !l && k === here ? 'checked' : ''}> ${n}${owned.includes(k) ? ' (yours)' : ''}</label>`).join('')}
    <label><input type="checkbox" class="shopOn" value="all"> All platforms, including future ones</label></div>
    ${l ? '' : '<input id="shopName" placeholder="Your name" aria-label="Your name" autocomplete="name"><input id="shopEmail" type="email" placeholder="Your email" aria-label="Your email" autocomplete="email">'}
    <p class="sub" id="shopPrice"></p><p class="problem" role="alert" id="shopProblem"></p>
    <button type="button" id="shopBuy" disabled>${l ? 'Upgrade' : 'Buy'}</button>
    ${l ? '' : '<button type="button" class="link" id="shopRestore">Already bought? Email me my key</button>'}
    <p class="sub">You pay in your browser, once. The app picks up your key by itself${l ? '' : ', and it is emailed to you too'}. Prices and plans may change at any time.</p>` : '';
  box.innerHTML = `<h3>License</h3>${l ? `<p class="sub"><b>Licensed to ${esc(l.name)}</b> (${esc(l.email)}) for ${esc(platformWords(l.on))}.</p><p class="problem" role="alert">${esc(problem)}</p>${shop}<button type="button" class="link" id="licenseForget">Remove license from this device</button>`
    : `<p class="sub">${LICENSE.required ? 'The free version does everything, and puts a small line on every exported page. A license removes it.' : 'This version is free. You don\u2019t need a license.'}</p>${shop}${shop ? '<p class="sub"><b>Have a key already?</b></p>' : ''}<textarea id="licenseKey" rows="3" placeholder="MOC1-\u2026" aria-label="License key" spellcheck="false" autocomplete="off"></textarea><p class="problem" role="alert">${esc(problem)}</p><button type="button" id="licenseUse">Use this key</button>`}
    <p class="sub">The key is checked on this device, with no internet.</p>`;
  const use = $('#licenseUse'), drop = $('#licenseForget'), buy = $('#shopBuy');
  const done = () => { renderLicense(); page.redraw(); };
  if (use) use.onclick = async () => { const text = $('#licenseKey').value, r = await useKey(text); if (r.ok) { buying = null; done(); } else { renderLicense(r.why); $('#licenseKey').value = text; } };
  if (drop) drop.onclick = () => { forgetLicense(); done(); };
  if (!buy) return;
  const say = (t) => { const p = $('#shopProblem'); if (p) p.textContent = t; };
  const ticks = () => [...box.querySelectorAll('.shopOn:checked:not(:disabled)')].map((c) => c.value);
  const price = async () => {
    const on = ticks(), out = $('#shopPrice'); say(''); buy.disabled = true;
    if (!on.length) { out.textContent = l ? 'Tick what you want to add.' : 'Tick the platforms you want.'; return; }
    try {
      const q = await quote(on, keyText()); if (ticks().join() !== on.join() || !buy.isConnected) return;
      out.textContent = `${q.on[0] === 'all' ? 'All platforms' : q.on.map((p) => PLATFORMS[p]).join(', ')}: ${dollars(q.amount)}${l ? ' to upgrade' : ', one time'}`; buy.disabled = false;
    } catch (e) { out.textContent = ''; say(e.message); }
  };
  box.querySelectorAll('.shopOn').forEach((c) => { c.onchange = price; });
  buy.onclick = async () => {
    buy.disabled = true; say('');
    try {
      const c = await checkout({ on: ticks(), name: $('#shopName')?.value, email: $('#shopEmail')?.value, have: keyText() }), mine = (buying = {});
      openExternal(c.url); if ($('#shopPrice')) $('#shopPrice').textContent = 'Waiting for your payment in the browser\u2026';
      const key = await waitForKey(c.claim, { stop: () => buying !== mine }); if (buying !== mine) return; buying = null;
      if (!key) { renderLicense('The payment didn\u2019t arrive. If you paid, your key is in your email: paste it here.'); return; }
      const r = await useKey(key); if (r.ok) { done(); status('Thank you! Your license is active on this device.'); } else renderLicense(r.why);
    } catch (e) { say(e.message); buy.disabled = false; }
  };
  const back = $('#shopRestore');
  if (back) back.onclick = async () => {
    const email = ($('#shopEmail').value || '').trim(); if (!/^\S+@\S+\.\S+$/.test(email)) { say('Enter your email address first.'); $('#shopEmail').focus(); return; }
    try { await restore(email); say(''); $('#shopPrice').textContent = `If ${email} has a license, the key is on its way to that address.`; } catch (e) { say(e.message); }
  };
  price();
}
