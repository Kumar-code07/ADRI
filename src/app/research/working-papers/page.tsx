import type { Metadata } from "next";
import { PublicationTypeListing } from "@/components/PublicationTypeListing";

export const metadata: Metadata = {
  title: "Working Papers",
  description: "Work-in-progress research papers sharing ADRI's emerging findings for discussion.",
};

export default function WorkingPapersPage() {
  return (
    <PublicationTypeListing
      type="Working Paper"
      title="Working Papers"
      lede="Emerging findings and work in progress, shared to invite discussion and feedback."
    />
  );
}
