// What the About page says beyond the model's own facts: who the build is by, and the other notes.
export const MEMBER_WORDS = 'one of our members', STAFF_WORDS = 'one of our staff';
export const CREDIT_WORDS = ['Made by', 'Perfected by', 'Modified by'];
/** Who a credit can be for. Older guides have only member true/false. */
export const CREDIT_KINDS = [['member', 'One of our members'], ['staff', 'Staff'], ['custom', 'Custom'], ['other', 'Someone else']];
const typed = (c) => String(c.name || '').trim(), words = (c) => String(c.role || '').trim();
/** "member", "staff", "custom" or "other". */
export const creditKind = (c) => (c.who === 'staff' || c.who === 'custom' ? c.who : c.member !== false ? 'member' : 'other');
/** Sets who a credit is for, keeping `member` right for older versions of the app. */
export function setCreditKind(c, k) { c.member = k === 'member'; if (k === 'staff' || k === 'custom') c.who = k; else delete c.who; if (k !== 'custom') delete c.role; }
/** "one of our members", "one of our staff" or their own words; null for someone else. */
const group = (c) => { const k = creditKind(c); return k === 'member' ? MEMBER_WORDS : k === 'staff' ? STAFF_WORDS : k === 'custom' && words(c) ? words(c) : null; };
/** What they did, as the About page says it. */
export const creditWord = (c) => (CREDIT_WORDS.includes(c.word) ? c.word : CREDIT_WORDS[0]);
/** What the About page says beside the word: null when there is nothing to say. */
export const creditValue = (c) => { const g = group(c), n = typed(c); return g ? (n ? `${n}, ${g}` : g[0].toUpperCase() + g.slice(1)) : n || null; };
/** The same as a short sentence, for a cover: "Made by our member Sam". */
export const creditCover = (c) => {
  if (!creditValue(c)) return null;
  const g = group(c), n = typed(c), k = creditKind(c), w = creditWord(c);
  return !g ? `${w} ${n}` : !n ? `${w} ${g}` : `${w} ${k === 'member' ? `our member ${n}` : k === 'staff' ? `our staff member ${n}` : `${n}, ${g}`}`;
};
/** The credits that have something to say, as facts for the About page. */
export const creditSpecs = (d) => (d.credits || []).filter(creditValue).map((c) => ({ label: creditWord(c), value: creditValue(c) }));
/** The About page's facts, with the credits first. */
export const shownSpecs = (d) => [...creditSpecs(d), ...(d.specs || [])];
/** The credits as short sentences, for a cover. */
export const creditCovers = (d) => (d.credits || []).map(creditCover).filter(Boolean);
/** The credits as one line, for the kid guide's cover. */
export const creditLine = (d) => creditCovers(d).join('  \u00b7  ') || null;
export const NOTES_HEADING = 'Notes';
/** The other notes, one paragraph for each block. */
export const noteParas = (d) => String(d.notes || '').split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean);
/** What the About page prints: the About text, then the notes under their own heading. */
export const aboutBlocks = (d) => [...(d.about || []).map((text) => ({ text })), ...(noteParas(d).length ? [{ text: NOTES_HEADING, heading: true }, ...noteParas(d).map((text) => ({ text }))] : [])];
/** The About text, then the other notes. */
export const shownAbout = (d) => [...(d.about || []), ...String(d.notes || '').split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean)];
