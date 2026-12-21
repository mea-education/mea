import "server-only";

/**
 * Checks the Cloudflare Turnstile token (spam protection). Passes when Turnstile is not set up,
 * so the form works during development.
 */
export async function passesSpamCheck(token: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret, response: token }),
      signal: AbortSignal.timeout(10_000),
    });
    return ((await res.json()) as { success?: boolean }).success === true;
  } catch (e) {
    console.error("Turnstile check failed:", e);
    return false;
  }
}
