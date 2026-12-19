"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { getSupabase, plainError, setupError } from "@/lib/supabase";
import { btn, Note, type NoteState } from "./ui";

type Mode = "in" | "up" | "forgot" | "new";

const MODES: Record<Mode, { title: string; line: string; go: string; passLabel: string; links: Mode[] }> = {
  in: { title: "Log in", line: "Welcome back.", go: "Log in", passLabel: "Password", links: ["up", "forgot"] },
  up: { title: "Create your account", line: "For students and parents.", go: "Create account", passLabel: "Password (at least 8 characters)", links: ["in"] },
  forgot: { title: "Reset your password", line: "Enter your email. We'll send you a link.", go: "Send the link", passLabel: "", links: ["in"] },
  new: { title: "Pick a new password", line: "Use at least 8 characters.", go: "Save password", passLabel: "New password", links: [] },
};
const LINK_TEXT: Record<Mode, string> = { up: "Create an account", in: "I have an account", forgot: "Forgot password?", new: "" };

const label = "grid gap-2 text-[16px] font-bold";
const input =
  "min-h-[54px] w-full rounded-2xl border-2 border-ink/55 bg-white px-[18px] py-2.5 text-[17px] font-medium text-ink focus:border-ink";
const link = "min-h-11 justify-self-start py-2 text-left font-bold underline underline-offset-4";

const offNote: NoteState = setupError ? { text: setupError, bad: true } : null;
const accountUrl = () => `${location.origin}/account`;

export function LoginForm() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("in");
  const [note, setNote] = useState<NoteState>(offNote);
  const [busy, setBusy] = useState<"go" | "resend" | null>(null);
  const [showPass, setShowPass] = useState(false);
  const [resendTo, setResendTo] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passRef = useRef<HTMLInputElement>(null);
  const focusNext = useRef(false);
  const c = MODES[mode];

  const change = (m: Mode, next: NoteState = null) => {
    setMode(m);
    setNote(next);
    setResendTo("");
    setShowPass(false);
    setPassword("");
  };

  /* Arriving from an email link, or already signed in */
  useEffect(() => {
    const db = getSupabase();
    if (!db) return;
    const query = new URLSearchParams(location.search);
    const linkError = new URLSearchParams(location.hash.slice(1)).get("error_code") || query.get("error_code");
    let active = true, recovering = query.get("mode") === "new";
    const { data: { subscription } } = db.auth.onAuthStateChange((event) => {
      if (event !== "PASSWORD_RECOVERY") return;
      recovering = true;
      setMode("new");
    });
    db.auth.getSession().then(({ data }) => {
      if (!active) return;
      if (data.session) {
        if (recovering) setMode("new");
        else router.replace("/account");
      } else if (linkError || recovering) {
        setNote({ text: plainError({ code: linkError || "otp_expired" }), bad: true });
      }
    });
    return () => { active = false; subscription.unsubscribe(); };
  }, [router]);

  /* Put the cursor in the first field after switching form */
  useEffect(() => {
    if (!focusNext.current) return;
    focusNext.current = false;
    (nameRef.current ?? emailRef.current)?.focus();
  }, [mode]);

  const run = async (which: "go" | "resend", work: () => Promise<void>) => {
    setBusy(which);
    try { await work(); } catch (e) { setNote({ text: plainError(e), bad: true }); } finally { setBusy(null); }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const db = getSupabase();
    if (!db || busy) return;
    setNote(null);
    setResendTo("");
    const mail = email.trim();
    const wrong = (text: string, field: HTMLInputElement | null) => { setNote({ text, bad: true }); field?.focus(); };
    if (mode !== "new" && !/^\S+@\S+\.\S+$/.test(mail)) return wrong("Enter your email address.", emailRef.current);
    if (mode === "in" && !password) return wrong("Enter your password.", passRef.current);
    if ((mode === "up" || mode === "new") && password.length < 8) return wrong("Your password needs at least 8 characters.", passRef.current);

    run("go", async () => {
      if (mode === "in") {
        const { error } = await db.auth.signInWithPassword({ email: mail, password });
        if (error) {
          if (error.code === "email_not_confirmed") setResendTo(mail);
          throw error;
        }
        router.push("/account");
      } else if (mode === "up") {
        const { data, error } = await db.auth.signUp({ email: mail, password, options: { data: { name: name.trim() }, emailRedirectTo: accountUrl() } });
        if (error) throw error;
        if (data.session) return router.push("/account");
        change("in", { text: "Check your email and open our link to finish. Already have an account? Just log in." });
        setResendTo(mail);
      } else if (mode === "forgot") {
        const { error } = await db.auth.resetPasswordForEmail(mail, { redirectTo: `${location.origin}/login?mode=new` });
        if (error) throw error;
        setNote({ text: "If that email has an account, a link is on its way." });
      } else {
        const { error } = await db.auth.updateUser({ password });
        if (error) throw error;
        router.push("/account");
      }
    });
  };

  const resend = () => run("resend", async () => {
    const { error } = await getSupabase()!.auth.resend({ type: "signup", email: resendTo, options: { emailRedirectTo: accountUrl() } });
    if (error) throw error;
    setNote({ text: "Sent. Check your inbox and spam folder." });
  });

  return (
    <form noValidate onSubmit={submit} className="grid w-full max-w-[440px] animate-enter gap-[18px]">
      <h1 className="text-[clamp(32px,3.6vw,48px)] leading-[1.1] font-semibold tracking-[-.03em] text-balance">{c.title}</h1>
      <p>{c.line}</p>
      <Note note={note} />
      {mode === "up" && (
        <label className={label}>Your name<input ref={nameRef} className={input} autoComplete="name" maxLength={80} value={name} onChange={(e) => setName(e.target.value)} /></label>
      )}
      {mode !== "new" && (
        <label className={label}>Email<input ref={emailRef} className={input} type="email" autoComplete="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
      )}
      {mode !== "forgot" && (
        <>
          <label className={label}>
            <span>{c.passLabel}</span>
            <input ref={passRef} className={input} type={showPass ? "text" : "password"} autoComplete={mode === "in" ? "current-password" : "new-password"} value={password} onChange={(e) => setPassword(e.target.value)} />
          </label>
          <button type="button" className={link} aria-pressed={showPass} onClick={() => setShowPass(!showPass)}>{showPass ? "Hide password" : "Show password"}</button>
        </>
      )}
      <button className={btn.ink} disabled={!!setupError || busy === "go"}>{busy === "go" ? "One moment…" : c.go}</button>
      {resendTo && <button type="button" className={btn.plain} disabled={busy === "resend"} onClick={resend}>{busy === "resend" ? "One moment…" : "Send the email again"}</button>}
      <div className="flex flex-wrap gap-x-6 gap-y-1">
        {c.links.map((m) => (
          <button key={m} type="button" className={link} onClick={() => { focusNext.current = true; change(m, offNote); }}>{LINK_TEXT[m]}</button>
        ))}
      </div>
    </form>
  );
}
