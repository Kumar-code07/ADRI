import type { Metadata } from "next";
import { PublicationTypeListing } from "@/components/PublicationTypeListing";

export const metadata: Metadata = {
  title: "Research Papers",
  description: "Peer research and analytical papers presenting ADRI's findings and methods.",
};

export default function ResearchPapersPage() {
  return (
    <PublicationTypeListing
      type="Research Paper"
      title="Research Papers"
      lede="Analytical research papers sharing ADRI's findings, methods and emerging evidence."
    />
  );
}
