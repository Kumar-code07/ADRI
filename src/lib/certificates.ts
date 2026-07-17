/**
 * Internship certificate registry. Sample issued certificates for the mock
 * phase — in production this is backed by ADRI's records. Students look up a
 * certificate by its ID to verify authenticity and download a copy.
 */

export interface Certificate {
  id: string;
  holderName: string;
  programme: string;
  department: string;
  mentor: string;
  startDate: string; // ISO
  endDate: string; // ISO
  issueDate: string; // ISO
  grade: string;
}

export const CERTIFICATES: Certificate[] = [
  {
    id: "ADRI-INT-2026-0042",
    holderName: "Priya Sharma",
    programme: "Research Internship — Public Health Systems",
    department: "Centre for Health Policy (CHP)",
    mentor: "Dr. Ravi Kumar",
    startDate: "2026-01-06",
    endDate: "2026-03-31",
    issueDate: "2026-04-05",
    grade: "Excellent",
  },
  {
    id: "ADRI-INT-2026-0031",
    holderName: "Rahul Verma",
    programme: "Internship — Climate & Environment Research",
    department: "Centre for Studies on Environment and Climate (CSEC)",
    mentor: "Dr. Ananya Singh",
    startDate: "2026-01-02",
    endDate: "2026-03-15",
    issueDate: "2026-03-20",
    grade: "Very Good",
  },
  {
    id: "ADRI-INT-2025-0198",
    holderName: "Aisha Khan",
    programme: "Summer Research Internship — Governance & Public Finance",
    department: "Centre for Economic Policy and Public Finance (CEPPF)",
    mentor: "Dr. Meera Prasad",
    startDate: "2025-05-15",
    endDate: "2025-07-15",
    issueDate: "2025-07-20",
    grade: "Excellent",
  },
  {
    id: "ADRI-INT-2025-0157",
    holderName: "Vikram Das",
    programme: "Internship — Rural Livelihoods & Social Protection",
    department: "ADRI Patna",
    mentor: "Dr. Farhan Ali",
    startDate: "2025-06-01",
    endDate: "2025-08-31",
    issueDate: "2025-09-04",
    grade: "Good",
  },
];

// A publicly shareable demo ID (shown on the verify page for testing).
export const DEMO_CERTIFICATE_ID = "ADRI-INT-2026-0042";

const byId = new Map(CERTIFICATES.map((c) => [c.id.toUpperCase(), c]));

/** Case-/whitespace-insensitive lookup. */
export function getCertificate(id: string): Certificate | undefined {
  return byId.get(id.trim().toUpperCase());
}
