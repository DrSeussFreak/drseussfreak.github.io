// The folder picker for the Android app (Android has no Google Picker of its own). The app opens
//   pick.html#token=<drive.file access token>
// in a Custom Tab. The token is in the fragment, so it never reaches a server, and it's wiped from the address bar at
// once. The picked folder goes back only to the app, as recipebox://drive-folder?id=<id> (or ?cancel=1).
import { pickFolder } from "./picker.js";

const RETURN = "recipebox://drive-folder";
const params = new URLSearchParams(location.hash.slice(1));
const token = params.get("token");
history.replaceState(null, "", location.pathname);
const msg = document.getElementById("msg"), back = document.getElementById("back");

function done(query, text) {
  const url = `${RETURN}?${query}`;
  msg.textContent = text;
  back.href = url; back.hidden = false;
  location.href = url; // Chrome may need the button tap instead
}

if (!token) msg.textContent = "Open this from Recipe Box: Settings › Google Drive backup › Pick the App Backups folder.";
else {
  pickFolder(token).then(
    (id) => (id && /^[A-Za-z0-9_-]{1,200}$/.test(id) ? done(`id=${encodeURIComponent(id)}`, "Got it. Going back to Recipe Box…") : done("cancel=1", "No folder was picked.")),
    (e) => { msg.textContent = e.message; back.href = `${RETURN}?cancel=1`; back.hidden = false; },
  );
}
