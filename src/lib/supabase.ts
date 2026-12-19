import { createBrowserClient } from "@supabase/ssr";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";

/** Older Supabase secret keys look like the public one, so read the role inside. */
function isOldSecret(k: string) {
  try {
    return JSON.parse(atob(k.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))).role === "service_role";
  } catch {
    return false;
  }
}

export const setupError =
  !url || !key
    ? "Login is not available right now. Please try again later."
    : /^(sb_secret_|sk_|rk_)/.test(key) || isOldSecret(key)
      ? "The Supabase key in your environment is a secret key. Remove it, replace that key in your dashboard, and use the publishable key."
      : "";

/** Browser client (one shared instance). Null until the project's keys are set. */
export const getSupabase = () => (setupError ? null : createBrowserClient(url, key));

/** Cheap check for a saved session cookie. Only for choosing a link label, never for access. */
export const hasSessionCookie = () => /(^|;\s*)sb-[^=]+-auth-token(\.\d+)?=/.test(document.cookie);

const MESSAGES: Record<string, string> = {
  invalid_credentials: "That email and password don't match. Try again, or reset your password.",
  email_not_confirmed: "Confirm your email first. Check your inbox and spam folder for our link.",
  weak_password: "Pick a stronger password. Use at least 8 characters, with letters and numbers.",
  same_password: "That is your current password. Pick a new one.",
  email_address_invalid: "That email address doesn't look right. Check it and try again.",
  over_email_send_rate_limit: "Too many emails sent. Wait a while, then try again.",
  over_request_rate_limit: "Too many tries. Wait a few minutes, then try again.",
  otp_expired: "That link has expired or was already used. Ask for a new one.",
  signup_disabled: "New accounts are closed right now.",
  email_address_not_authorized: "We can't send email to that address yet. The site owner needs to connect an email service in Supabase.",
  user_already_exists: "You already have an account. Log in, or reset your password.",
  email_exists: "You already have an account. Log in, or reset your password.",
  email_provider_disabled: "Email login is switched off in Supabase.",
  unexpected_failure: "We couldn't finish that. The confirmation email may have failed to send. Try again in a few minutes.",
};

/** Turns an error into plain words. The code can come from a link, so only show it when it looks real. */
export function plainError(error: unknown) {
  const { code = "", message = "" } = (error ?? {}) as { code?: string; message?: string };
  if (Object.hasOwn(MESSAGES, code)) return MESSAGES[code];
  if (/fetch|network/i.test(message)) return "We can't reach the server. Check your internet and try again.";
  return `That did not work. Try again in a minute.${/^[a-z_]{3,40}$/.test(code) ? ` (Reason: ${code})` : ""}`;
}
