"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getSupabase, plainError, setupError } from "@/lib/supabase";
import { btn, Card, Note, type NoteState } from "./ui";

type Db = NonNullable<ReturnType<typeof getSupabase>>;
type Member = { status: string; kind: string; current_period_end: string | null; cancel_at_period_end: boolean };
type Plan = { name: string; description?: string; amount: number; currency: string; interval?: string; interval_count?: number };
type Membership = { title: string; text: string; tag?: string; price?: string; per?: string; canJoin?: boolean; canManage?: boolean };

const isMember = (m: Member | null) => !!m && ["active", "trialing"].includes(m.status);

/** Calls the "billing" Supabase Edge Function. Until it exists, the page says payments are not open yet. */
async function billing<T>(db: Db, action: "plan" | "checkout" | "portal") {
  const { data, error } = await db.functions.invoke<T>("billing", { body: { action } });
  if (error) throw error;
  return data as T;
}

/* Database rules mean this can only ever return the signed-in person's own row. */
async function getMember(db: Db) {
  const { data, error } = await db.from("members").select("status, kind, current_period_end, cancel_at_period_end").maybeSingle<Member>();
  if (error) throw error;
  return data;
}

function money({ amount, currency }: Plan) {
  const f = new Intl.NumberFormat(undefined, { style: "currency", currency });
  return f.format(amount / 10 ** (f.resolvedOptions().maximumFractionDigits ?? 2));
}

async function loadMembership(db: Db): Promise<Membership> {
  const m = await getMember(db);
  const title = "Membership", canManage = !!m;
  if (m && ["past_due", "unpaid", "paused"].includes(m.status)) {
    return { title, canManage, tag: "Payment needed", text: "Your last payment didn't go through. Update your card to keep your membership." };
  }
  if (m && isMember(m)) {
    const d = m.current_period_end && new Date(m.current_period_end).toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" });
    const text = m.kind === "one_time" ? "Paid in full. Nothing more to pay."
      : !d ? "Your membership is running."
      : m.cancel_at_period_end ? `Cancelled. It stays active until ${d}.` : `Renews on ${d}.`;
    return { title, canManage, tag: "Active", text };
  }
  try {
    const p = await billing<Plan>(db, "plan");
    const n = p.interval_count ?? 1;
    return {
      title: p.name,
      text: p.description || "You see the full price before you pay.",
      price: money(p),
      per: p.interval && (n > 1 ? ` every ${n} ${p.interval}s` : ` per ${p.interval}`),
      canJoin: true,
      canManage,
    };
  } catch {
    return { title, canManage, text: "Payments are not open yet. Check back soon." };
  }
}

export function AccountPanel() {
  const router = useRouter();
  const [note, setNote] = useState<NoteState>(setupError ? { text: setupError, bad: true } : null);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [plan, setPlan] = useState<Membership>({ title: "Membership", text: "Checking your membership." });
  const [busy, setBusy] = useState("");

  useEffect(() => {
    const db = getSupabase();
    if (!db) return;
    let active = true;
    const linkError = location.hash.includes("error") ? location.hash : "";
    const paid = new URLSearchParams(location.search).get("paid");

    (async () => {
      const { data: { session } } = await db.auth.getSession();
      if (!active) return;
      if (!session) return router.replace(`/login${linkError}`);
      history.replaceState(null, "", location.pathname);
      setUser({ name: session.user.user_metadata?.name || "", email: session.user.email ?? "" });
      if (paid === "no") setNote({ text: "No payment was taken. You can join whenever you like." });
      if (paid === "yes") {
        /* Coming back from checkout proves nothing. Wait until the payment has been recorded. */
        setNote({ text: "Confirming your payment." });
        let confirmed = false;
        for (let i = 0; i < 10 && active && !confirmed; i++) {
          confirmed = isMember(await getMember(db).catch(() => null));
          if (!confirmed) await new Promise((r) => setTimeout(r, 1500));
        }
        if (!active) return;
        if (!confirmed) {
          setPlan({ title: "Membership", text: "Waiting for the payment to be confirmed." });
          return setNote({ text: "Your payment is still being confirmed. Refresh in a few minutes, and don't pay twice." });
        }
        setNote({ text: "You're in. Thanks for joining." });
      }
      try {
        const next = await loadMembership(db);
        if (active) setPlan(next);
      } catch (e) {
        if (!active) return;
        setPlan({ title: "Membership", text: "We couldn't load your membership." });
        setNote({ text: plainError(e), bad: true });
      }
    })();
    return () => { active = false; };
  }, [router]);

  const leave = async (action: "checkout" | "portal") => {
    setBusy(action);
    try {
      location.href = (await billing<{ url: string }>(getSupabase()!, action)).url;
    } catch (e) {
      setNote({ text: plainError(e), bad: true });
    } finally {
      setBusy("");
    }
  };
  const logOut = async () => {
    await getSupabase()?.auth.signOut({ scope: "local" });
    // A full page load on purpose, so nothing from the old session stays in memory.
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    location.href = "/";
  };

  return (
    <div className="mx-auto max-w-[1000px] px-[clamp(16px,3vw,32px)] pt-3.5 pb-20">
      <header className="mb-[clamp(40px,6vw,72px)] flex min-h-[76px] items-center justify-between gap-5 rounded-full py-2 pr-3 pl-7 shadow-bar">
        <Link href="/" aria-label="Malaysia Education Advisory, home" className="flex min-h-12 items-center">
          <Image className="h-auto w-[290px] max-[561px]:hidden" src="/logos/logo-f.png" width={1000} height={87} alt="Malaysia Education Advisory" loading="eager" />
          <Image className="hidden h-auto w-[78px] max-[561px]:block" src="/logos/logo-b.png" width={480} height={318} alt="Malaysia Education Advisory" loading="eager" />
        </Link>
        {user && <button type="button" className={btn.ink} onClick={logOut}>Log out</button>}
      </header>
      <main>
        <h1 className="text-[clamp(32px,3.6vw,48px)] leading-[1.1] font-semibold tracking-[-.03em] text-balance">{user?.name ? `Hi, ${user.name}` : "My account"}</h1>
        <Note note={note} className="mt-6" />
        {user && (
          <div className="mt-8 grid grid-cols-2 items-start gap-5 max-[821px]:grid-cols-1">
            <Card>
              <h2 className="text-2xl leading-[1.3] font-semibold tracking-[-.02em]">Your details</h2>
              <dl className="grid gap-3.5">
                <div><dt className="text-[15px] font-bold">Name</dt><dd className="wrap-anywhere">{user.name || "Not added"}</dd></div>
                <div><dt className="text-[15px] font-bold">Email</dt><dd className="wrap-anywhere">{user.email}</dd></div>
              </dl>
              <Link className={btn.plain} href="/#first">Open your checklist</Link>
            </Card>
            <Card>
              <h2 className="text-2xl leading-[1.3] font-semibold tracking-[-.02em]">{plan.title}</h2>
              {plan.tag && <span className="inline-block rounded-full bg-gold px-4 py-1.5 text-[16px] font-bold">{plan.tag}</span>}
              {plan.price && <p className="text-[40px] leading-[1.1] font-bold tracking-[-.03em]">{plan.price}<small className="text-[17px] font-semibold tracking-normal">{plan.per}</small></p>}
              <p>{plan.text}</p>
              {plan.canJoin && <button type="button" className={btn.gold} disabled={!!busy} onClick={() => leave("checkout")}>{busy === "checkout" ? "One moment…" : "Join now"}</button>}
              {plan.canManage && <button type="button" className={btn.plain} disabled={!!busy} onClick={() => leave("portal")}>{busy === "portal" ? "One moment…" : "Payments and receipts"}</button>}
            </Card>
          </div>
        )}
      </main>
    </div>
  );
}
