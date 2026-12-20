// Where the backup lives in Google Drive: My Drive › App Backups › RecipeBox (the same as the Android and Mac apps,
// core/.../sync/DriveFolders.kt). Never deletes or trashes anything.
// `drive` is { search(q) → [{id,name,parents,mimeType}], get(id) → item or null, createFolder(name, parent) → id,
// move(id, addParent, removeParents, newName), rename(id, name) }, plus optionally `memory` { load() → id or null,
// save(id or null) }: the folder picked on this device.
// Never makes an App Backups folder on its own: with drive.file one made by another app is invisible, so when none is
// visible ensureAppFolder throws NeedsDriveFolderError and the app offers Google's folder picker or "Make a new App Backups".
export const APP_BACKUPS_FOLDER = "App Backups";
export const APP_FOLDER = "RecipeBox";
export const FOLDER_MIME = "application/vnd.google-apps.folder";
const OLD_FOLDER_NAMES = ["Recipe Box", APP_FOLDER];

export class NeedsDriveFolderError extends Error {
  constructor() {
    super("Recipe Box can't see an App Backups folder in your Google Drive. Pick App Backups in Google Drive, or make a new one.");
    this.name = "NeedsDriveFolderError";
  }
}

const topFolders = (drive, name) => drive.search(`name = '${name}' and mimeType = '${FOLDER_MIME}' and 'root' in parents`);
const childFolder = async (drive, name, parent) =>
  (await drive.search(`name = '${name}' and mimeType = '${FOLDER_MIME}' and '${parent}' in parents`))[0] || null;
const isTop = async (drive, item) => (await topFolders(drive, item.name)).some((f) => f.id === item.id);

/** App Backups/RecipeBox if it exists; looks in every visible App Backups, in case there's more than one. */
export async function findAppFolder(drive) {
  for (const backups of await topFolders(drive, APP_BACKUPS_FOLDER)) {
    const rb = await childFolder(drive, APP_FOLDER, backups.id);
    if (rb) return rb.id;
  }
  return null;
}

const visibleAppBackups = async (drive) => (await topFolders(drive, APP_BACKUPS_FOLDER))[0]?.id || null;
const remember = (drive, id) => { drive.memory?.save(id); return id; };

/** The folder picked on this device, if it's still a folder Recipe Box can open (forgotten otherwise). */
export async function remembered(drive) {
  const id = drive.memory?.load();
  if (!id) return null;
  const item = await drive.get(id);
  if (item && item.mimeType === FOLDER_MIME && !(await misplaced(drive, item))) return id;
  drive.memory.save(null);
  return null;
}

/** RecipeBox's folder: picked here, else App Backups/RecipeBox (made inside a visible App Backups). Never makes App Backups. */
// STRICT: Recipe Box saves only in App Backups/RecipeBox. True when its folder is at the top of My Drive or inside a folder
// with any other name, such as "App Backups (1)". A parent it can't see is an App Backups another app made.
async function misplaced(drive, item) {
  if (await isTop(drive, item)) return true;
  const parent = item.parents?.[0] ? await drive.get(item.parents[0]) : null;
  return !!parent && parent.name !== APP_BACKUPS_FOLDER;
}

export async function ensureAppFolder(drive) {
  const id = (await remembered(drive)) || (await findAppFolder(drive));
  if (id) return id;
  const backups = await visibleAppBackups(drive);
  if (!backups) throw new NeedsDriveFolderError();
  return drive.createFolder(APP_FOLDER, backups);
}

/**
 * A folder picked in Google's folder picker (which also lets Recipe Box open it). RecipeBox (or the old "Recipe Box",
 * renamed) is used as it is; in App Backups, RecipeBox is found or made. Any other folder is refused. Remembered.
 */
export async function usePicked(drive, id) {
  const item = await drive.get(id);
  if (!item) throw new Error("Google Drive didn't let Recipe Box open that folder. Try picking it again.");
  if (item.mimeType !== FOLDER_MIME) throw new Error("That isn't a folder. Pick App Backups, or the RecipeBox folder inside it.");
  const own = item.name === APP_FOLDER || OLD_FOLDER_NAMES.includes(item.name);
  if (!own && item.name !== APP_BACKUPS_FOLDER) throw new Error(`“${item.name}” can't be used. The folder has to be named exactly App Backups.`);
  if (own && await misplaced(drive, item)) throw new Error(`That ${item.name} folder isn't inside App Backups. Pick App Backups instead.`);
  let folder;
  if (item.name === APP_FOLDER) folder = item.id;
  else if (OLD_FOLDER_NAMES.includes(item.name)) { await drive.rename(item.id, APP_FOLDER); folder = item.id; }
  else {
    folder = (await childFolder(drive, APP_FOLDER, item.id))?.id;
    if (!folder) {
      folder = (await childFolder(drive, "Recipe Box", item.id))?.id;
      if (folder) await drive.rename(folder, APP_FOLDER);
      else folder = await drive.createFolder(APP_FOLDER, item.id);
    }
  }
  return remember(drive, folder);
}

/** The person chose "Make a new App Backups": App Backups at the top of My Drive, RecipeBox inside. */
export async function makeNewAppBackups(drive) {
  return remember(drive, (await findAppFolder(drive)) || await drive.createFolder(APP_FOLDER, (await visibleAppBackups(drive)) || await drive.createFolder(APP_BACKUPS_FOLDER, "root")));
}

/**
 * Puts the sync file in App Backups/RecipeBox, best effort; true if something moved or was renamed.
 * - A folder picked on this device wins: the file moves into it (only the file; its old folder stays).
 * - A folder inside App Backups, or inside a folder this app can't see (drive.file: an App Backups made by another app,
 *   or one the user moved it into by hand), is never moved out; an old name ("Recipe Box") is renamed where it is.
 * - A top-level "Recipe Box"/RecipeBox folder moves into App Backups whole (renamed) when there's no RecipeBox there
 *   yet; otherwise, or when the file is somewhere else, only the file moves and the old folder stays.
 * - A file in a folder this app can't see is left alone. A failed call leaves things as they are; sync carries on.
 */
export async function settle(drive, file) {
  try {
    const parentId = file.parents?.[0];
    if (!parentId) return false;
    const chosen = await remembered(drive);
    if (chosen) {
      if (chosen === parentId) return false;
      await drive.move(file.id, chosen, file.parents, null);
      return true;
    }
    const parent = await drive.get(parentId);
    if (!parent) return false;
    const atTop = await isTop(drive, parent);
    if (!atTop) {
      const grand = parent.parents?.[0] ? await drive.get(parent.parents[0]) : null;
      if (!grand || (grand.name === APP_BACKUPS_FOLDER && await isTop(drive, grand))) {
        if (parent.name === APP_FOLDER || !OLD_FOLDER_NAMES.includes(parent.name)) return false;
        await drive.rename(parent.id, APP_FOLDER);
        return true;
      }
    }
    const existing = await findAppFolder(drive);
    if (!existing && atTop && OLD_FOLDER_NAMES.includes(parent.name)) {
      const backups = await visibleAppBackups(drive);
      if (!backups) return false; // no App Backups visible: nothing is made here
      await drive.move(parent.id, backups, parent.parents || [], parent.name === APP_FOLDER ? null : APP_FOLDER);
    } else {
      await drive.move(file.id, existing || await ensureAppFolder(drive), file.parents || [], null);
    }
    return true;
  } catch (e) {
    console.warn("Couldn't move the backup into App Backups:", e.message);
    return false;
  }
}
