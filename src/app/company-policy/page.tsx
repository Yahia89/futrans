import PolicyDocument from "@/components/PolicyDocument";
import { pageMetadata } from "@/lib/metadata";

const policies = [
  {
    id: "purpose",
    title: "1. Purpose",
    content:
      "Future Transportation LLC is committed to providing safe, reliable, and professional transportation services for seniors, individuals with disabilities, and community members across the Twin Cities metro and all 87 Minnesota counties. These policies ensure consistent service quality, safety, and accountability for all clients, agencies, and partners.",
  },
  {
    id: "payment",
    title: "2. Payment Policy",
    subsections: [
      {
        subtitle: "2.1 Timely Payment Requirement",
        items: [
          "All invoices must be paid within 7 business days of receipt.",
          "Services for the affected client will be paused immediately if not paid.",
          "No new rides will be scheduled until balance is cleared.",
          "Future Transportation LLC reserves the right to discontinue partnership with agencies that repeatedly delay payments.",
        ],
      },
      {
        subtitle: "2.2 Non-Payment or Repeated Issues",
        items: [
          "Decline future referrals",
          "Terminate the service relationship",
          "Require pre-payment for any future rides",
        ],
      },
    ],
  },
  {
    id: "scheduling",
    title: "3. Scheduling Policy",
    items: [
      "3.1 Ride Requests: All rides must be scheduled at least 24 hours in advance unless otherwise approved.",
      "3.2 Same-Day Requests: Same-day rides are not guaranteed and depend on availability.",
      "3.3 Pickup Window: Drivers may arrive 10 minutes before or after the scheduled pickup time.",
    ],
  },
  {
    id: "cancellation",
    title: "4. Cancellation & No-Show Policy",
    items: [
      "4.1 Cancellations: Must be made at least 2 hours before the scheduled pickup time.",
      "4.2 No-Shows: A client is considered a no-show if: The driver arrives and the client is not present OR The driver waits 10 minutes with no response.",
      "Note: No-shows may be billed at the full trip rate.",
    ],
  },
  {
    id: "safety",
    title: "5. Safety Policy",
    items: [
      "5.1 Seatbelts: All clients must wear seatbelts unless medically exempt.",
      "5.2 Wheelchair Securement: All mobility devices must be properly secured before transport.",
      "5.3 Behavior & Conduct: Drivers and clients must maintain respectful, professional behavior at all times. Aggressive or unsafe behavior may result in service termination.",
    ],
  },
  {
    id: "driver",
    title: "6. Driver Conduct & Requirements",
    items: [
      "Maintain a valid driver’s license, insurance, and vehicle registration.",
      "Pass background checks as required.",
      "Follow all company procedures and report incidents immediately.",
      "Maintain clean, safe, and reliable vehicles.",
    ],
  },
  {
    id: "service-area",
    title: "7. Service Area",
    items: [
      "The Twin Cities metro & All 87 Minnesota counties",
      "Medicaid waiver clients & NEMT clients",
      "Employment support programs",
      "County agencies and case managers",
    ],
  },
  {
    id: "communication",
    title: "8. Communication Policy",
    items: [
      "8.1 SMS Notifications: Clients may receive text messages for confirmations, arrival alerts, and updates.",
      "8.2 Opt-out: Reply STOP to opt out of SMS notifications.",
      "8.3 Professionalism: All communication must remain respectful and professional.",
    ],
  },
  {
    id: "refusal",
    title: "9. Service Refusal",
    items: [
      "Payment issues remain unresolved.",
      "A client poses a safety risk or engages in abusive behavior.",
      "An agency repeatedly violates scheduling or payment policies.",
    ],
  },
  {
    id: "updates",
    title: "10. Policy Updates",
    content:
      "Future Transportation LLC may update these policies at any time. Agencies and clients will be notified of major changes.",
  },
];

export const metadata = pageMetadata(
  "/company-policy",
  "Company Policy",
  "Read Future Transportation’s rules for scheduling, payments, cancellations, safety and driver conduct. Download the driver and office staff policies.",
);

export default function CompanyPolicyPage() {
  return (
    <PolicyDocument
      title="Company Policy"
      summary="Future Transportation LLC standard operating procedures, payment terms, and safety guidelines."
      sections={policies}
    >
      <section className="pt-8">
        <h2 className="text-2xl font-semibold tracking-tight text-foreground">
          Official Documents
        </h2>
        <p className="mt-4">
          Access our official policy documents in PDF format for your records and reference.
        </p>
        <div className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
          <a
            href="https://futuretransportion.pages.dev/Driver%20Policy.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-cobalt underline underline-offset-4"
          >
            Drivers Policy
          </a>
          <a
            href="https://futuretransportion.pages.dev/Office%20Staff%20Policy.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-cobalt underline underline-offset-4"
          >
            Office Staff Policy
          </a>
        </div>
      </section>
    </PolicyDocument>
  );
}
