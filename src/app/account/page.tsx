import type { Metadata } from "next";
import { AccountPanel } from "@/components/account/AccountPanel";

export const metadata: Metadata = { title: "My account", robots: { index: false } };

export default function AccountPage() {
  return <AccountPanel />;
}
