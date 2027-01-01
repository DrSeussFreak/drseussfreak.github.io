// What the About page says beyond the model's own facts: who the build is by, and the other notes.
import { QR_LONGEST } from './qr.js?v=20270101151118';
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
export const SKILL_LEVELS = ['Beginner', 'Intermediate', 'Advanced', 'Expert', 'Master'];
/** The skill level picked for this guide, if any: a label on the guide. */
export const shownSkill = (d) => (SKILL_LEVELS.includes(d.skill) ? d.skill : null);
export const skillLine = (d) => (shownSkill(d) ? `Skill level: ${shownSkill(d)}` : null);
/** A level to suggest from the size of the build. Never printed unless it is picked. */
export const suggestedSkill = (pieces) => SKILL_LEVELS[pieces < 60 ? 0 : pieces < 200 ? 1 : pieces < 500 ? 2 : pieces < 1000 ? 3 : 4];
/** The facts the About page prints larger: the credits, then the skill level. */
export const bigSpecs = (d) => [...creditSpecs(d), ...linkSpecs(d), ...(shownSkill(d) ? [{ label: 'Skill level', value: shownSkill(d) }] : []), ...(shownTime(d) ? [{ label: 'Build time', value: shownTime(d) }] : [])];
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
const creditOnly = (d) => (d.credits || []).map(creditCover).filter(Boolean);
/** The cover's lines under the title: who it is by, then what it is linked to. */
export const creditCovers = (d) => [...creditOnly(d), ...linkCovers(d)];
/** The credits as one line, for the kid guide's cover. */
export const creditLine = (d) => creditOnly(d).join('  \u00b7  ') || null;
export const NOTES_HEADING = 'Notes';
/** The other notes, one paragraph for each block. */
export const noteParas = (d) => String(d.notes || '').split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean);
/** What the About page prints: the About text, then the notes under their own heading. */
export const aboutBlocks = (d) => [...(d.about || []).map((text) => ({ text })), ...(noteParas(d).length ? [{ text: NOTES_HEADING, heading: true }, ...noteParas(d).map((text) => ({ text }))] : [])];
/** The About text, then the other notes. */
export const shownAbout = (d) => [...(d.about || []), ...String(d.notes || '').split(/\n\s*\n/).map((x) => x.trim()).filter(Boolean)];

// Links to a LEGO set, a MOC on Rebrickable, or any web page: as many as wanted. The same rules are in Sources/Model.swift.
export const LINK_WORDS = ['Based on', 'Alternate build of', 'Goes with', 'Inspired by', 'See also'];
export const LINK_KINDS = [['set', 'LEGO set'], ['moc', 'Rebrickable MOC'], ['web', 'Web page']];
export const linkKind = (l) => (LINK_KINDS.some(([k]) => k === l.kind) ? l.kind : 'set');
export const linkWord = (l) => (LINK_WORDS.includes(l.word) ? l.word : LINK_WORDS[0]);
/** The set number as Rebrickable writes it ("10294-1"), or null. "10294", "10294-1" and "Set 10294" all work. */
export const setNumber = (l) => { const m = /^(?:set\s*)?#?(\d{3,7})(-\d{1,2})?$/i.exec(trimmed(l.number)); return m ? m[1] + (m[2] || '-1') : null; };
/** The MOC number as Rebrickable writes it ("MOC-12345"), or null. "12345", "moc 12345" and "MOC-12345" all work. */
export const mocNumber = (l) => { const m = /^(?:moc[\s-]*)?#?(\d{1,7})$/i.exec(trimmed(l.number)); return m ? `MOC-${m[1]}` : null; };
/** Where the link goes, or null while it isn't filled in properly. */
export function rowURL(l) {
  const k = linkKind(l);
  if (k === 'set') return setNumber(l) ? `https://rebrickable.com/sets/${setNumber(l)}/` : null;
  if (k === 'moc') return mocNumber(l) ? `https://rebrickable.com/mocs/${mocNumber(l)}/` : null;
  return linkURL({ link: l.number });
}
/** What is wrong with a row, in words for the user. Null when it is fine or still empty. */
export function rowProblem(l) {
  if (!trimmed(l.number) || rowURL(l)) return null;
  const k = linkKind(l);
  return k === 'set' ? 'A set number is 3 to 7 digits, such as 10294.' : k === 'moc' ? 'A MOC number is digits only, such as 12345.' : linkProblem({ link: l.number }) || 'That doesn\u2019t look like a web address.';
}
const shortURL = (u) => u.replace(/^https?:\/\/(www\.)?|\/$/gi, '');
/** What the row is called: "LEGO set 10294, Titanic", "MOC-12345, Tiny Castle by A. Builder", or the page's name. */
export function rowTitle(l) {
  const k = linkKind(l), name = trimmed(l.name), by = trimmed(l.author), u = rowURL(l); if (!u) return null;
  if (k === 'set') return `LEGO set ${setNumber(l).replace(/-1$/, '')}${name ? `, ${name}` : ''}`;
  if (k === 'moc') return `${mocNumber(l)}${name ? `, ${name}` : ''}${by ? ` by ${by}` : ''}`;
  return `${name || shortURL(u)}${by ? ` by ${by}` : ''}`;
}
const goodLinks = (d) => (d.links || []).filter(rowURL);
/** The links as facts for the About page, with the address to type or tap. */
export const linkSpecs = (d) => goodLinks(d).map((l) => ({ label: linkWord(l), value: rowTitle(l).startsWith(shortURL(rowURL(l))) ? rowTitle(l) : `${rowTitle(l)} (${shortURL(rowURL(l))})` }));
/** The links as short lines for a cover: "Based on LEGO set 10294, Titanic". */
export const linkCovers = (d) => goodLinks(d).map((l) => `${linkWord(l)} ${rowTitle(l)}`);
/** Where a printed cover line or About fact leads, or null when it isn't a link. */
export const printedURL = (d, line) => { const l = goodLinks(d), i = Math.max(linkCovers(d).indexOf(line), linkSpecs(d).findIndex((s) => s.value === line)); return i < 0 ? null : rowURL(l[i]); };
