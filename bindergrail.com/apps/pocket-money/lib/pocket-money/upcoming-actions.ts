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
  const supabase = createClient();
  const values = { status, amount: item.amount, bucket_id: item.bucketId };

  // Never write over a posted row: a stale tab could otherwise make a paid
  // charge payable again.
  const changed = await supabase
    .from("pm_recurring_occurrences")
    .update(values)
    .eq("recurring_id", item.id)
    .eq("due_date", item.dueDate)
    .neq("status", "posted")
    .select("id");
  if (changed.error) return failed;
  if (changed.data.length) return null;

  const { error } = await supabase.from("pm_recurring_occurrences").insert({
    user_id: userId,
    recurring_id: item.id,
    due_date: item.dueDate,
    ...values,
  });
  if (!error) return null;
  // The row exists and wasn't updated, so it has been posted.
  return error.code === "23505" ? "That one is already logged." : failed;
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

/**
 * Deletes a logged transaction. If it came from a recurring charge, that charge
 * becomes due again instead of staying marked as paid.
 */
export async function deleteTransaction(id: string): Result {
  const supabase = createClient();
  // Read the link first: deleting the transaction clears it.
  const { data: paid } = await supabase
    .from("pm_recurring_occurrences")
    .select("id")
    .eq("transaction_id", id);
  const { error } = await supabase.from("pm_transactions").delete().eq("id", id);
  if (error) return failed;
  if (paid?.length) {
    await supabase
      .from("pm_recurring_occurrences")
      .delete()
      .in("id", paid.map((o) => o.id));
  }
  return null;
}
