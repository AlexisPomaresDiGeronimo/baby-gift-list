# Baby gift list

A shared baby gift wish list. Guests tap a gift to reserve it, and reserved gifts disappear from the list for everyone else. Guests need no account. Only the parents can see who reserved what.

Live page: https://alexispomaresdigeronimo.github.io/baby-gift-list/

## One-time Firebase setup

1. Go to https://console.firebase.google.com and create a project (Google Analytics is not needed).
2. **Build → Firestore Database → Create database.** Pick a location near you (e.g. `eur3`) and start in production mode.
3. **Build → Authentication → Get started.** Under *Sign-in method*, enable **Anonymous** and **Google**.
4. **Authentication → Settings → Authorized domains**: add `alexispomaresdigeronimo.github.io`.
5. **Project settings (gear icon) → Your apps → Web (`</>`)**: register an app, then copy the `firebaseConfig` values into [`firebase-config.js`](firebase-config.js).
6. **Firestore → Rules**: paste the contents of [`firestore.rules`](firestore.rules) and publish.

## Parents' sign-in

Parents open https://alexispomaresdigeronimo.github.io/baby-gift-list/?admin, type the parents' password and press **Σύνδεση γονέων**. No email or Google account is needed. The password is not stored in this repo: it belongs to a Firebase Email/Password account (`PARENT_LOGIN` in `firebase-config.js`, an internal name that never receives email), and Firebase checks it. Its user ID is `OWNER_UID`, which must also appear in `firestore.rules`.

To change the password, go to Firebase console → Authentication → Users, open the menu on that account and choose **Reset password**… or ask whoever set it up to update it.

Signing in shows each guest's name under the gifts they reserved, and lets you cancel any reservation. You can also add a gift with the **+ Προσθήκη δώρου** button at the bottom of each category, or remove one with its **✕**. The first time you sign in, the built-in gift list is copied to Firebase; from then on the list in Firebase is the one everyone sees.

## How it works

- `gifts` collection: the gift list. Readable by everyone, editable only by the parents.
- `claims` collection: which gifts are reserved. Readable by everyone, with no names in it.
- `names` collection: the name each guest typed. Only the parents' account can read it.
- Guests are signed in anonymously in the background, so each browser can cancel only its own reservations.
