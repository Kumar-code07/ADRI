import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { Container } from "@/components/ui/Container";
import { GalleryExplorer } from "@/components/GalleryExplorer";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Stories from the field — a photo archive of ADRI's research, fieldwork, events and community engagement across Bihar.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Stories from the field"
        title="Gallery"
        lede="A visual record of ADRI's work — research, fieldwork, events and community engagement across Bihar."
        crumbs={[{ label: "Home", href: "/" }, { label: "Gallery" }]}
      />
      <Container className="py-section">
        <GalleryExplorer />
      </Container>
    </>
  );
}
