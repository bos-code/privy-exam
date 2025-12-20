# users collection

Each user document created by `verifyAndUpsertUser` has the following fields:

- `uid` (string): Firebase uid, used as the canonical identifier for the user.
- `name` (string | null): display name (from Google or firebase profile).
- `email` (string | null): user's email address.
- `profileImage` (string | null): URL to avatar/profile picture (from Google if available).
- `authProvider` ("email" | "google"): which provider the user authenticated with.
- `createdAt` (number): timestamp (Date.now()) when the user document was first created.

Indexing: Consider adding an index on `uid` for fast lookups.
