// Firebase web config. These values are safe to be public; access is controlled by firestore.rules.
export const firebaseConfig = {
  apiKey: "AIzaSyB8voA0D1GUqTPSzRXAC3rziGUHzygV0jw",
  authDomain: "baby-gift-list-ae3bc.firebaseapp.com",
  projectId: "baby-gift-list-ae3bc",
  storageBucket: "baby-gift-list-ae3bc.firebasestorage.app",
  messagingSenderId: "959636543806",
  appId: "1:959636543806:web:64468fa0f645b6d9dbf46f"
};

// The parents' account. They sign in at ?admin by typing only the password;
// this address is just an internal account name in Firebase and never receives email.
export const PARENT_LOGIN = "goneis@baby-gift-list-ae3bc.app";

// That account's Firebase user ID. Must match OWNER_UID in firestore.rules.
export const OWNER_UID = "58MsKPZFG7YJ3SbYuPaZRewngK22";
