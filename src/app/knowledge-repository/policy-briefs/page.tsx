import type { Metadata } from "next";
import { PublicationTypeListing } from "@/components/PublicationTypeListing";

export const metadata: Metadata = {
  title: "Policy Briefs",
  description: "Concise, evidence-based policy briefs from ADRI for policymakers and practitioners.",
};

export default function PolicyBriefsPage() {
  return (
    <PublicationTypeListing
      type="Policy Brief"
      title="Policy Briefs"
      lede="Concise, evidence-based recommendations translating ADRI's research for policymakers and practitioners."
    />
  );
}
