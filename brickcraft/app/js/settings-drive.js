// Backs up the one brickcraft-settings.vault in Drive. The vault format itself is in settings-vault.js.
import { FILE_NAME, MAX_FILE_BYTES } from './settings-vault.js?v=b05f21cb34';

const SEEN = 'vaultRevision';

export class StaleBackupError extends Error {
  constructor(file) { super('A different backup is in Google Drive.'); this.file = file; }
}

export const revisionOf = (file) => file?.headRevisionId ?? (file?.version === undefined ? null : `v${file.version}`);

/**
 * Updates the single vault in place. If Drive holds a revision this device has not seen, nothing is written
 * unless the person explicitly chose to replace it.
 */
export async function backupVault({ drive, kv, bytes, replace = false }) {
  const existing = await drive.findVault(FILE_NAME);
  if (existing) {
    const seen = await kv.get(SEEN);
    if (!replace && seen !== revisionOf(existing)) throw new StaleBackupError(existing);
  }
  const saved = existing ? await drive.updateVault(existing.id, bytes) : await drive.createVault(FILE_NAME, bytes);
  await kv.set(SEEN, revisionOf(saved));
  return saved;
}

/** Returns null when no backup exists. Nothing is recorded until the restore is confirmed. */
export async function fetchVault({ drive }) {
  const file = await drive.findVault(FILE_NAME);
  if (!file) return null;
  return { file, bytes: await drive.read(file.id, { maxBytes: MAX_FILE_BYTES }) };
}

export const markVaultRestored = (kv, file) => kv.set(SEEN, revisionOf(file));

/** Every settings backup BrickCraft can see. Normally one. */
export const listVaults = ({ drive }) => drive.findAll(FILE_NAME);

/** Moves the given settings backups to Google Drive's trash. Failures are returned, not thrown. */
export async function trashVaults({ drive, kv }, files) {
  const failed = [];
  for (const f of files) {
    try { await drive.trash(f.id); } catch { failed.push(f); }
  }
  if (!failed.length) await kv.del?.(SEEN);
  return { moved: files.length - failed.length, failed };
}
