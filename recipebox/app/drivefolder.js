// Where the backup lives in Google Drive: My Drive › App Backups › RecipeBox (the same as the Android and Mac apps,
// core/.../sync/DriveFolders.kt). Never deletes or trashes anything.
// `drive` is { search(q) → [{id,name,parents}], get(id) → item or null, createFolder(name, parent) → id, move(id, addParent, removeParents, newName) }.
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

/** True if the file is in App Backups/RecipeBox, or Drive won't show enough to tell (then it stays where it is). */
export async function isInAppFolder(drive, file) {
  const parent = file.parents?.[0] && await drive.get(file.parents[0]);
  if (!parent) return true;
  if (parent.name !== APP_FOLDER || await isTop(drive, parent)) return false;
  // An App Backups this app can't see was made by another app; RecipeBox was moved in there on purpose.
  const grand = parent.parents?.[0] && await drive.get(parent.parents[0]);
  if (!grand) return true;
  return grand.name === APP_BACKUPS_FOLDER && await isTop(drive, grand);
}

/**
 * Moves the sync file into App Backups/RecipeBox if it's somewhere else: a top-level "Recipe Box" folder moves in
 * whole (renamed) when there's no RecipeBox yet; otherwise only the file moves and the old folder stays.
 * Best effort: true if something moved; false if nothing needed to or a move failed (sync carries on).
 */
export async function settle(drive, file) {
  try {
    if (await isInAppFolder(drive, file)) return false;
    const old = file.parents?.[0] ? await drive.get(file.parents[0]) : null;
    const existing = await findAppFolder(drive);
    if (!existing && old && OLD_FOLDER_NAMES.includes(old.name) && await isTop(drive, old)) {
      await drive.move(old.id, await appBackups(drive), old.parents || [], old.name === APP_FOLDER ? null : APP_FOLDER);
    } else {
      await drive.move(file.id, existing || await ensureAppFolder(drive), file.parents || [], null);
    }
    return true;
  } catch (e) {
    console.warn("Couldn't move the backup into App Backups:", e.message);
    return false;
  }
}
