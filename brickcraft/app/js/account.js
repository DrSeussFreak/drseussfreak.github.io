// Persistent "Sign in with Google" (Firebase Auth). Guests never load the SDK or contact Google.
// Firebase holds no BrickCraft data: it only remembers who is signed in on this browser.

// Public client identifiers for Firebase project brickcraft-a0770.
const FIREBASE_CONFIG = Object.freeze({
  apiKey: 'AIzaSyBS1AmL9CsPjQoI4bPOiv8H-zEa6X8Glgs',
  authDomain: 'brickcraft-a0770.firebaseapp.com',
  projectId: 'brickcraft-a0770',
  storageBucket: 'brickcraft-a0770.firebasestorage.app',
  messagingSenderId: '108353610142',
  appId: '1:108353610142:web:dd80444a41a4c0a5d1368f',
});

/** Holds no identity: it only tells the next page load to restore a saved session. */
export const SESSION_HINT = 'brickcraft.hasAccount';

export function accountView(user) {
  if (!user) return null;
  const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u001f\u007f-\u009f‪-‮⁦-⁩]/g, '').trim().slice(0, max);
  const name = clean(user.displayName, 80) || clean(user.email, 120) || 'Signed in';
  return { uid: user.uid, name, email: clean(user.email, 120), initial: Array.from(name)[0]?.toUpperCase() ?? '?' };
}

export function authMessage(error) {
  const code = String(error?.code ?? '');
  if (code.includes('popup-closed') || code.includes('cancelled-popup')) return 'Sign-in was closed before it finished.';
  if (code.includes('popup-blocked')) return 'Your browser blocked the sign-in window. Allow pop-ups for this site and try again.';
  if (code.includes('network')) return 'You appear to be offline.';
  if (code.includes('unauthorized-domain')) return "Sign-in isn't allowed from this address.";
  return "Sign-in didn't finish. Try again.";
}

export function createAccount({ storage, onUser }) {
  let ready = null; let sdk = null; let auth = null;
  const hint = {
    read() { try { return storage?.getItem(SESSION_HINT) === '1'; } catch { return false; } },
    write(on) { try { if (on) storage?.setItem(SESSION_HINT, '1'); else storage?.removeItem(SESSION_HINT); } catch { /* fine */ } },
  };
  function load() {
    ready ??= (async () => {
      sdk = await import('./firebase.js?v=d130f9aa8b');
      sdk.setLogLevel('silent');
      const app = sdk.initializeApp(FIREBASE_CONFIG);
      auth = sdk.initializeAuth(app, { persistence: [sdk.indexedDBLocalPersistence, sdk.browserLocalPersistence], popupRedirectResolver: sdk.browserPopupRedirectResolver });
      await auth.authStateReady();
      sdk.onAuthStateChanged(auth, (user) => { hint.write(Boolean(user)); onUser(accountView(user)); });
    })().catch((e) => { ready = null; throw e; });
    return ready;
  }
  return {
    hasSessionHint: () => hint.read(),
    prepare: load,
    async signIn() {
      await load();
      if (auth.currentUser) return;
      // Basic identity only: Google is asked for name, email, and profile alone.
      const provider = new sdk.GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      await sdk.signInWithPopup(auth, provider, sdk.browserPopupRedirectResolver);
    },
    async signOut() { if (auth) await sdk.signOut(auth); hint.write(false); },
    email: () => auth?.currentUser?.email ?? '',
  };
}
