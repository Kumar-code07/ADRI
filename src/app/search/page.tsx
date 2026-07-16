import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { SearchClient } from "./SearchClient";

export const metadata: Metadata = {
  title: "Search",
  description: "Search across ADRI's publications, blogs, events, researchers, centres and districts.",
};

export default function SearchPage() {
  return (
    <>
      <PageHero
        eyebrow="Search ADRI"
        title="Search"
        crumbs={[{ label: "Home", href: "/" }, { label: "Search" }]}
      />
      <Container className="py-section">
        <div className="mx-auto max-w-3xl">
          <Suspense fallback={<p className="text-slate">Loading search…</p>}>
            <SearchClient />
          </Suspense>
        </div>
      </Container>
    </>
  );
}
