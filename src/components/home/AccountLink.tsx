"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { hasSessionCookie } from "@/lib/supabase";

const subscribe = () => () => {};

/** "Log in", or "My account" when there is a saved session. */
export function AccountLink() {
  const signedIn = useSyncExternalStore(subscribe, hasSessionCookie, () => false);
  return signedIn ? <Link href="/account">My account</Link> : <Link href="/login">Log in</Link>;
}
