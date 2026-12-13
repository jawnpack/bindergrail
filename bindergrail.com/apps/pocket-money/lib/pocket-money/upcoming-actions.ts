/**
 * Browser-side writes for holds and recurring charges. Each returns null on
 * success or a message to show. Posting and completing go through database
 * functions, so a spend can't be half saved or logged twice.
 */
import { createClient } from "@/lib/supabase/client";
import type { UpcomingItem } from "./spendable";

type Result = Promise<string | null>;
const failed = "That didn't save. Try again.";

async function record(
  userId: string,
  item: UpcomingItem,
  status: "reserved" | "skipped"
): Result {
  const { error } = await createClient()
    .from("pm_recurring_occurrences")
    .upsert(
      {
        user_id: userId,
        recurring_id: item.id,
        due_date: item.dueDate,
        status,
        amount: item.amount,
        bucket_id: item.bucketId,
      },
      { onConflict: "recurring_id,due_date" }
    );
  return error ? failed : null;
}

export const reserve = (userId: string, item: UpcomingItem) =>
  record(userId, item, "reserved");

export const skip = (userId: string, item: UpcomingItem) =>
  record(userId, item, "skipped");

/** Removes a hand reservation or a skip. Posted rows are never touched. */
export async function clearOccurrence(
  recurringId: string,
  dueDate: string
): Result {
  const { error } = await createClient()
    .from("pm_recurring_occurrences")
    .delete()
    .eq("recurring_id", recurringId)
    .eq("due_date", dueDate)
    .neq("status", "posted");
  return error ? failed : null;
}

export async function pay(
  item: UpcomingItem,
  date: string,
  amount: number
): Result {
  const supabase = createClient();
  const { error } =
    item.kind === "hold"
      ? await supabase.rpc("pm_complete_hold", {
          p_hold_id: item.id,
          p_date: date,
        })
      : await supabase.rpc("pm_post_occurrence", {
          p_recurring_id: item.id,
          p_due_date: item.dueDate,
          p_date: date,
          p_amount: amount,
        });
  if (!error) return null;
  return /already_posted|hold_not_pending/.test(error.message)
    ? "That one is already logged."
    : failed;
}

export async function deleteHold(id: string): Result {
  const { error } = await createClient().from("pm_holds").delete().eq("id", id);
  return error ? failed : null;
}
