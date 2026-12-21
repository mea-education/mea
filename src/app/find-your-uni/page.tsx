import type { Metadata } from "next";
import { getCatalog } from "@/features/catalog/server";
import { FindUni } from "@/features/find-uni";
import { PageHeader } from "@/shared/ui/PageHeader";

export const metadata: Metadata = {
  title: "Find your uni",
  description: "Answer six quick questions and see which Malaysian universities fit what you want to study, your budget and where you'd like to live.",
  alternates: { canonical: "/find-your-uni" },
};

export default async function FindYourUniPage() {
  return (
    <>
      <PageHeader
        crumbs={[{ label: "Home", href: "/" }, { label: "Find your uni" }]}
        label="Find your uni"
        title="Find universities that fit you"
        lead="Six quick questions. Your answers stay on this page unless you choose to send them to us."
      />
      <FindUni catalog={await getCatalog()} />
    </>
  );
}
