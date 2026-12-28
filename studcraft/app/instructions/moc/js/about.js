// What the About page says beyond the model's own facts: who the build is by, and the other notes.
export const MEMBER_WORDS = 'one of our members';
export const CREDIT_WORDS = ['Made by', 'Perfected by', 'Modified by'];
const typed = (c) => String(c.name || '').trim(), isMember = (c) => c.member !== false;
/** What they did, as the About page says it. */
export const creditWord = (c) => (CREDIT_WORDS.includes(c.word) ? c.word : CREDIT_WORDS[0]);
/** What the About page says beside the word: null for someone else without a name. */
export const creditValue = (c) => (isMember(c) ? (typed(c) ? `${typed(c)}, ${MEMBER_WORDS}` : MEMBER_WORDS[0].toUpperCase() + MEMBER_WORDS.slice(1)) : typed(c) || null);
/** The credits that have something to say, as facts for the About page. */
export const creditSpecs = (d) => (d.credits || []).filter(creditValue).map((c) => ({ label: creditWord(c), value: creditValue(c) }));
/** The About page's facts, with the credits first. */
export const shownSpecs = (d) => [...creditSpecs(d), ...(d.specs || [])];
/** The credits as one line, for the kid guide's cover. */
export const creditLine = (d) => (d.credits || []).filter(creditValue).map((c) => `${creditWord(c)} ${isMember(c) && !typed(c) ? MEMBER_WORDS : creditValue(c)}`).join('  \u00b7  ') || null;
export const NOTES_HEADING = 'Notes';
/** The other notes, one paragraph for each block. */
export const noteParas = (d) => String(d.notes || '').split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean);
/** What the About page prints: the About text, then the notes under their own heading. */
export const aboutBlocks = (d) => [...(d.about || []).map((text) => ({ text })), ...(noteParas(d).length ? [{ text: NOTES_HEADING, heading: true }, ...noteParas(d).map((text) => ({ text }))] : [])];
/** The About text, then the other notes. */
export const shownAbout = (d) => [...(d.about || []), ...String(d.notes || '').split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean)];
