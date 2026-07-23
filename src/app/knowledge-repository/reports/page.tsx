import type { Metadata } from "next";
import { PublicationTypeListing } from "@/components/PublicationTypeListing";

export const metadata: Metadata = {
  title: "Research Reports",
  description: "In-depth research reports presenting ADRI's study findings and analysis.",
};

export default function ReportsPage() {
  return (
    <PublicationTypeListing
      type="Research Report"
      title="Research Reports"
      lede="In-depth reports presenting the findings, methods and analysis behind ADRI's studies."
    />
  );
}
