# Convex backend for RobustQuiz

This folder contains Convex server functions and instructions to wire up authentication
using Firebase Admin for token verification. The flow is:

- Frontend authenticates users (Firebase client SDK) via Email/Password or Google OAuth.
- Frontend obtains the Firebase ID token and calls a Convex mutation `verifyAndUpsertUser`.
- The Convex mutation verifies the ID token (using the Firebase Admin SDK stored in a Convex secret),
  then upserts a `users` document and returns a small JSON payload your frontend can show as a popup.
- Further protected queries (e.g. `getCurrentUser`, `homepageUser`) accept the ID token and verify it
  server-side before returning user data.

## Required secrets

- `FIREBASE_SERVICE_ACCOUNT_JSON` — the entire Firebase service account JSON string (create it from GCP and
  then set it as a Convex secret). Example:

  ```bash
  convex secrets set FIREBASE_SERVICE_ACCOUNT_JSON "$(cat ./service-account.json)"
  ```

## Setup & deploy (local dev)

1. Install convex CLI: https://docs.convex.dev/ (if not already installed)
2. Initialize a Convex project (if you don't have one):

   ```bash
   convex init
   ```

3. Add the Firebase service account as a Convex secret:

   ```bash
   convex secrets set FIREBASE_SERVICE_ACCOUNT_JSON "$(cat ./service-account.json)"
   ```

4. Deploy functions:

   ```bash
   convex deploy
   ```

5. Or run locally while developing:

   ```bash
   convex dev
   ```

## Frontend integration (short)

- After successful Firebase sign-in on the client, call `currentUser.getIdToken()` to get the ID token.
- Call the Convex mutation `verifyAndUpsertUser` with the token. It returns `{ ok, message, user }`.
- Show `message` in a popup (e.g. "✅ You are signed in").
- Then call `homepageUser` (or `getCurrentUser`) with the same token to fetch homepage data.

See the `convex/functions` files for implementation details.
