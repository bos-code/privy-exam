/*
  Firebase initialization module.
  - Reads config from Vite env (`import.meta.env.VITE_*`)
  - Exports `app` and `auth` for application use
  - Keeps config out of source; put real values in `.env.local`
*/
import { initializeApp, FirebaseApp, getApps } from "firebase/app";
import { getAuth, type Auth } from "firebase/auth";

let app: FirebaseApp | null = null;
let auth: Auth | null = null;

export function initFirebase() {
  if (getApps().length > 0) return;

  const apiKey = import.meta.env.VITE_FIREBASE_API_KEY;
  const authDomain = import.meta.env.VITE_FIREBASE_AUTH_DOMAIN;
  const projectId = import.meta.env.VITE_FIREBASE_PROJECT_ID;
  const storageBucket = import.meta.env.VITE_FIREBASE_STORAGE_BUCKET;
  const messagingSenderId = import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID;
  const appId = import.meta.env.VITE_FIREBASE_APP_ID;

  if (!apiKey || !authDomain || !projectId || !appId) {
    // Fail fast in development so you know to set env vars
    if (import.meta.env.DEV) {
      // eslint-disable-next-line no-console
      console.warn(
        "Firebase env vars are missing. Please copy .env.example to .env.local and set the VITE_FIREBASE_* variables."
      );
    }
  }

  const firebaseConfig = {
    apiKey,
    authDomain,
    projectId,
    storageBucket,
    messagingSenderId,
    appId,
  };

  app = initializeApp(firebaseConfig);
  auth = getAuth(app);

  return { app, auth };
}

export function getFirebaseApp() {
  if (!app) initFirebase();
  return app!;
}

export function getFirebaseAuth() {
  if (!auth) initFirebase();
  return auth!;
}
