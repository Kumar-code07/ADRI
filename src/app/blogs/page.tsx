import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { BlogsExplorer } from "@/components/BlogsExplorer";

export const metadata: Metadata = {
  title: "Blogs",
  description:
    "Expert opinions, policy analysis, field experiences and institutional news from ADRI's researchers and collaborators.",
};

export default function BlogsPage({
  searchParams,
}: {
  searchParams: { tag?: string };
}) {
  return (
    <>
      <PageHero
        eyebrow="Blogs"
        title="Ideas, evidence and field notes"
        lede="Expert opinions, policy analysis, project updates and guest articles from ADRI's researchers and collaborators."
        crumbs={[{ label: "Home", href: "/" }, { label: "Blogs" }]}
      />
      <Container className="py-section">
        <BlogsExplorer initialTag={searchParams.tag} />
      </Container>
    </>
  );
}
