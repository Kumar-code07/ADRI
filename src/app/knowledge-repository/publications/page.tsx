import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { PublicationsExplorer } from "@/components/PublicationsExplorer";

export const metadata: Metadata = {
  title: "Publications",
  description:
    "Browse ADRI's publications — policy briefs, research reports, working papers, books, monographs and newsletters. Filter by type, theme and year.",
};

export default function PublicationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Knowledge Repository"
        title="Publications"
        lede="ADRI's unified knowledge repository. Filter by type, theme or year to find reports, policy briefs, working papers and more."
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Knowledge Repository", href: "/knowledge-repository" },
          { label: "Publications" },
        ]}
      />
      <Container className="py-section">
        <PublicationsExplorer />
      </Container>
    </>
  );
}
