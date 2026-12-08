// Paste the config from Firebase console → Project settings → Your apps → Web app.
// These values are safe to be public; access is controlled by firestore.rules.
export const firebaseConfig = {
  apiKey: "PASTE_API_KEY",
  authDomain: "PASTE_PROJECT.firebaseapp.com",
  projectId: "PASTE_PROJECT",
  storageBucket: "PASTE_PROJECT.appspot.com",
  messagingSenderId: "PASTE",
  appId: "PASTE"
};

// The parents' Firebase user ID (shown on the page after signing in at ?admin).
// Must match OWNER_UID in firestore.rules.
export const OWNER_UID = "";
