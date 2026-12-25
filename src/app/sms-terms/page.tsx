import PolicyDocument from "@/components/PolicyDocument";
import { pageMetadata } from "@/lib/metadata";

const smsSections = [
  {
    id: "types",
    title: "1. Types of Messages You May Receive",
    items: [
      "Ride confirmations",
      "Pickup and drop-off updates",
      "Schedule changes",
      "Service alerts",
      "Appointment reminders",
      "Account or billing notifications",
      "Customer support messages",
    ],
  },
  {
    id: "frequency",
    title: "2. Messaging Frequency",
    content:
      "Messaging frequency may vary depending on your ride schedule, service needs, or account activity.",
  },
  {
    id: "rates",
    title: "3. Message & Data Rates",
    content: "Message and data rates may apply depending on your mobile carrier plan.",
  },
  {
    id: "opt-out",
    title: "4. Opt-Out Instructions",
    content: "You may opt out of SMS messages at any time by replying: STOP",
    note: "After opting out, you will no longer receive text messages from Future Transportation LLC unless you opt in again.",
  },
  {
    id: "help",
    title: "5. Help & Support",
    content: "For assistance, reply: HELP",
    contact: true,
  },
  {
    id: "privacy",
    title: "6. Privacy Policy",
    content:
      "Your privacy is important to us. To learn how we collect, use, and protect your information, please visit our Privacy Policy.",
    link: { label: "View Privacy Policy", href: "/privacy-policy" },
    note: "SMS consent is not shared with third parties.",
  },
  {
    id: "terms",
    title: "7. Terms of Service",
    content:
      "For full Terms of Service and Operational Policies, please visit our Company Policy page.",
    link: { label: "View Company Policy", href: "/company-policy" },
  },
];

export const metadata = pageMetadata(
  "/sms-terms",
  "SMS Terms and Conditions",
  "Learn about ride alerts and text messages from Future Transportation, including message frequency, possible charges, how to get help and how to opt out.",
);

export default function SMSTermsPage() {
  return (
    <PolicyDocument
      title="SMS Terms"
      summary="Terms & Conditions for text messaging communications."
      updated="December 22, 2025"
      introduction="These SMS Terms & Conditions explain how Future Transportation LLC (“we,” “our,” or “us”) uses text messaging to communicate with clients and staff. By providing your mobile number and opting in to SMS communication, you agree to the terms below."
      sections={smsSections}
    />
  );
}
