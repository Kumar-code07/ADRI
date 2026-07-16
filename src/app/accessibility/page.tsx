import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";

export const metadata: Metadata = { title: "Accessibility" };

export default function AccessibilityPage() {
  return (
    <LegalPage
      title="Accessibility"
      intro="ADRI aims to make its website usable by everyone, including people who rely on assistive technologies."
    />
  );
}
