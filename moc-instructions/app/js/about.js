// What the About page says beyond the model's own facts: who the build is by, and the other notes.
import { QR_LONGEST } from './qr.js?v=20270101124940';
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
export const SKILL_LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Master'];
/** The skill level picked for this guide, if any: a label on the guide. */
export const shownSkill = (d) => (SKILL_LEVELS.includes(d.skill) ? d.skill : null);
export const skillLine = (d) => (shownSkill(d) ? `Skill level: ${shownSkill(d)}` : null);
/** A level to suggest from the size of the build. Never printed unless it is picked. */
export const suggestedSkill = (pieces) => SKILL_LEVELS[pieces < 60 ? 0 : pieces < 200 ? 1 : pieces < 500 ? 2 : 3];
/** The facts the About page prints larger: the credits, then the skill level. */
export const bigSpecs = (d) => [...creditSpecs(d), ...(shownSkill(d) ? [{ label: 'Skill level', value: shownSkill(d) }] : []), ...(shownTime(d) ? [{ label: 'Build time', value: shownTime(d) }] : [])];
/** The build time typed for this guide, if any, in the user's words ("15 minutes"). */
export const shownTime = (d) => String(d.buildTime || '').trim() || null;
const trimmed = (v) => String(v || '').trim();
const fullLink = (d) => { const t = trimmed(d.link); return /^https?:\/\//i.test(t) ? t : `https://${t}`; };
/** What is wrong with the guide's link, in words for the user. Null when it is fine or empty. */
export function linkProblem(d) {
  if (!trimmed(d.link)) return null;
  if (!/^https?:\/\/[^\s/?#:@]+\.[^\s/?#:@]+(:[0-9]+)?([/?#]\S*)?$/i.test(fullLink(d))) return 'Not printed: this is not a web address.';
  return new TextEncoder().encode(fullLink(d)).length > QR_LONGEST ? 'Not printed: this address is too long for a code that scans well.' : null;
}
/** The link typed for this guide with https:// added when it has neither, or null when it can't be printed. */
export const linkURL = (d) => (trimmed(d.link) && !linkProblem(d) ? fullLink(d) : null);
/** The link as it is printed: without https://, www. and a last slash. */
export const linkText = (d) => (linkURL(d) || '').replace(/^https?:\/\/(www\.)?|\/$/gi, '');
export const linkWords = (d) => trimmed(d.linkWords) || 'Scan for more';
export const timeLine = (d) => (shownTime(d) ? `Build time: ${shownTime(d)}` : null);
/** A build time to suggest: about 12 seconds a piece, in steps of 5 minutes. Never printed unless it is typed. */
export function suggestedTime(pieces) {
  const m = Math.max(5, Math.round((pieces * 12) / 60 / 5) * 5);
  if (m < 60) return `${m} minutes`;
  const h = Math.floor((m + 15) / 30) / 2;
  return h === 1 ? '1 hour' : `${h} hours`;
}
/** The About page's facts, with the credits and the skill level first. */
export const shownSpecs = (d) => [...bigSpecs(d), ...(d.specs || [])];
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
