// Google's folder picker (Google Picker API). With drive.file, Recipe Box can only see folders it made; picking a folder
// here also lets it open that folder, so an App Backups made by another app is used instead of a second one being made.
// The Picker API key is a browser key limited to the Picker API. It lives in picker-key.js, which is git-ignored and
// copied in when the site is deployed (see README). Without it the picker is off and only "Make a new App Backups" shows.
import { GOOGLE_CLIENT_ID } from "./config.js";

/** The Cloud project number: the digits before the first "-" of the OAuth client id. */
export const PROJECT_NUMBER = GOOGLE_CLIENT_ID.split("-")[0];

let keyPromise;
/** The Picker API key, or "" when this copy of the site has none. */
export function pickerKey() {
  keyPromise ??= import("./picker-key.js").then((m) => m.PICKER_KEY || "").catch(() => "");
  return keyPromise;
}

let gapiPromise;
function loadPicker() {
  gapiPromise ??= new Promise((resolve, reject) => {
    const done = () => window.gapi.load("picker", { callback: resolve, onerror: () => reject(new Error("Google's folder picker didn't load")) });
    if (window.gapi?.load) return done();
    const s = document.createElement("script");
    s.src = "https://apis.google.com/js/api.js";
    s.onload = done;
    s.onerror = () => { gapiPromise = null; reject(new Error("Google's folder picker didn't load. Check your connection.")); };
    document.head.append(s);
  });
  return gapiPromise;
}

/**
 * Shows the picker for folders in My Drive. Resolves to the picked folder's id, or null if cancelled.
 * `token` is the app's drive.file access token.
 */
export async function pickFolder(token, { title = "Pick App Backups, or App Backups › RecipeBox" } = {}) {
  const key = await pickerKey();
  if (!key) throw new Error("Google's folder picker isn't set up in this copy of Recipe Box.");
  await loadPicker();
  const p = window.google.picker;
  return new Promise((resolve) => {
    const view = new p.DocsView(p.ViewId.FOLDERS).setIncludeFolders(true).setSelectFolderEnabled(true)
      .setMimeTypes("application/vnd.google-apps.folder").setParent("root");
    new p.PickerBuilder().addView(view).setOAuthToken(token).setDeveloperKey(key).setAppId(PROJECT_NUMBER)
      .setOrigin(location.origin).setTitle(title)
      .setCallback((d) => {
        if (d.action === p.Action.PICKED && d.docs?.[0]?.id) resolve(d.docs[0].id);
        else if (d.action === p.Action.CANCEL) resolve(null);
      }).build().setVisible(true);
  });
}
