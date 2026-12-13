// Google's folder picker, shown in this page. StudCraft's per-file Drive access only lets it see folders it made; picking a folder
// here grants StudCraft that folder, so it can use an App Backups folder another app made.
import { DriveError } from './drive-rest.js';

// The Cloud project number (studcraft-cf85b). The picker needs it to grant StudCraft the picked folder.
export const PICKER_APP_ID = '75791561600';

/**
 * The browser API key (Picker API only) is written into js/picker-key.js at build time from the git-ignored
 * signing/mac-picker-key.txt. Without it the picker is off.
 */
export async function pickerKey(load = () => import('./picker-key.js')) {
  try {
    const key = (await load()).PICKER_KEY;
    return typeof key === 'string' && /^[A-Za-z0-9_-]{20,80}$/.test(key) ? key : '';
  } catch { return ''; }
}

function loadGapi(documentRef) {
  return new Promise((resolve, reject) => {
    if (globalThis.gapi?.load) { resolve(); return; }
    const script = documentRef.createElement('script');
    script.src = 'https://apis.google.com/js/api.js';
    script.async = true;
    script.onload = resolve;
    script.onerror = () => reject(new DriveError('offline'));
    documentRef.head.append(script);
  });
}

let gapiLoad = null;

/** Opens the picker. Resolves to the picked folder's id, or null when the person closes it. */
export async function pickDriveFolder({ token, key, appId = PICKER_APP_ID, documentRef = document, origin = location.origin }) {
  if (!token) throw new DriveError('auth');
  if (!key) throw new DriveError('fatal', 0, 'pickerNotConfigured');
  gapiLoad ??= loadGapi(documentRef).catch((e) => { gapiLoad = null; throw e; });
  await gapiLoad;
  await new Promise((resolve, reject) => globalThis.gapi.load('picker', { callback: resolve, onerror: () => reject(new DriveError('offline')) }));
  const picker = globalThis.google.picker;
  return new Promise((resolve) => {
    const view = new picker.DocsView(picker.ViewId.FOLDERS)
      .setIncludeFolders(true).setSelectFolderEnabled(true)
      .setMimeTypes('application/vnd.google-apps.folder').setParent('root');
    new picker.PickerBuilder()
      .addView(view).setOAuthToken(token).setDeveloperKey(key).setAppId(appId)
      .setOrigin(origin).setTitle('Pick App Backups, or App Backups › StudCraft')
      .setCallback((d) => {
        if (d.action === picker.Action.PICKED && d.docs?.[0]?.id) resolve(String(d.docs[0].id));
        else if (d.action === picker.Action.CANCEL) resolve(null);
      })
      .build().setVisible(true);
  });
}
