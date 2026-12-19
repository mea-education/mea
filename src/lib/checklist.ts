import type { getSupabase } from "./supabase";

type Db = NonNullable<ReturnType<typeof getSupabase>>;

/* Table checklist_ticks: one row per ticked item. Database rules limit each person to their own rows. */

export async function loadTicks(db: Db, userId: string): Promise<Set<string>> {
  const { data, error } = await db.from("checklist_ticks").select("item_id").eq("user_id", userId);
  if (error) throw error;
  return new Set(data.map((row) => row.item_id as string));
}

export async function addTicks(db: Db, userId: string, items: string[]) {
  const rows = items.map((item_id) => ({ user_id: userId, item_id }));
  const { error } = await db.from("checklist_ticks").upsert(rows, { onConflict: "user_id,item_id", ignoreDuplicates: true });
  if (error) throw error;
}

export async function removeTick(db: Db, userId: string, item: string) {
  const { error } = await db.from("checklist_ticks").delete().eq("user_id", userId).eq("item_id", item);
  if (error) throw error;
}
