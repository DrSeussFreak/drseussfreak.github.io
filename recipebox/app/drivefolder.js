// Where the backup lives in Google Drive: My Drive › App Backups › RecipeBox (the same as the Android and Mac apps,
// core/.../sync/DriveFolders.kt). Never deletes or trashes anything.
// `drive` is { search(q) → [{id,name,parents}], get(id) → item or null, createFolder(name, parent) → id,
// move(id, addParent, removeParents, newName), rename(id, name) }.
export const APP_BACKUPS_FOLDER = "App Backups";
export const APP_FOLDER = "RecipeBox";
export const FOLDER_MIME = "application/vnd.google-apps.folder";
const OLD_FOLDER_NAMES = ["Recipe Box", APP_FOLDER];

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

async function appBackups(drive) {
  return (await topFolders(drive, APP_BACKUPS_FOLDER))[0]?.id || drive.createFolder(APP_BACKUPS_FOLDER, "root");
}

/** App Backups/RecipeBox, making whichever part is missing (an App Backups this app can see is reused). */
export async function ensureAppFolder(drive) {
  return (await findAppFolder(drive)) || drive.createFolder(APP_FOLDER, await appBackups(drive));
}

/**
 * Puts the sync file in App Backups/RecipeBox, best effort; true if something moved or was renamed.
 * - A folder inside App Backups, or inside a folder this app can't see (drive.file: an App Backups made by another app,
 *   or one the user moved it into by hand), is never moved out; an old name ("Recipe Box") is renamed where it is.
 * - A top-level "Recipe Box"/RecipeBox folder moves into App Backups whole (renamed) when there's no RecipeBox there
 *   yet; otherwise, or when the file is somewhere else, only the file moves and the old folder stays.
 * - A file in a folder this app can't see is left alone. A failed call leaves things as they are; sync carries on.
 */
export async function settle(drive, file) {
  try {
    const parent = file.parents?.[0] ? await drive.get(file.parents[0]) : null;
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
      await drive.move(parent.id, await appBackups(drive), parent.parents || [], parent.name === APP_FOLDER ? null : APP_FOLDER);
    } else {
      await drive.move(file.id, existing || await ensureAppFolder(drive), file.parents || [], null);
    }
    return true;
  } catch (e) {
    console.warn("Couldn't move the backup into App Backups:", e.message);
    return false;
  }
}
