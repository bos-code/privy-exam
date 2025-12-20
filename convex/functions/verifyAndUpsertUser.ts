import { mutation } from "convex/server";
import admin from "firebase-admin";

function initFirebaseAdmin() {
  if (!admin.apps.length) {
    const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
    if (!raw)
      throw new Error("Missing FIREBASE_SERVICE_ACCOUNT_JSON Convex secret");
    const creds = JSON.parse(raw);
    admin.initializeApp({ credential: admin.credential.cert(creds) });
  }
}

export default mutation(async ({ db }, idToken: string) => {
  initFirebaseAdmin();

  const decoded = await admin.auth().verifyIdToken(idToken);
  const uid = decoded.uid;
  const email = decoded.email ?? null;
  const name = decoded.name ?? null;
  const profileImage = (decoded.picture as string) ?? null;
  const provider =
    decoded.firebase?.sign_in_provider ?? (decoded.provider || "email");
  const authProvider =
    typeof provider === "string" && provider.includes("google")
      ? "google"
      : "email";
  const createdAt = Date.now();

  // Try to find existing user by `uid` field
  const q = db.query("users").filter((q) => q.eq(q.field("uid"), uid));
  const existing = await q.first();

  let user;
  if (existing) {
    user = await db.patch(existing._id, {
      name,
      email,
      profileImage,
      authProvider,
    });
  } else {
    user = await db.insert("users", {
      uid,
      name,
      email,
      profileImage,
      authProvider,
      createdAt,
    });
  }

  return {
    ok: true,
    message: "✅ You are signed in",
    user,
  };
});
