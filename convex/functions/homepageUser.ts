import { query } from "convex/server";

export default query(async ({ db }, uid: string) => {
  if (!uid) return null;
  const q = db.query("users").filter((q) => q.eq(q.field("uid"), uid));
  const user = await q.first();
  if (!user) return null;
  return { name: user.name ?? null, profileImage: user.profileImage ?? null };
});
