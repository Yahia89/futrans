import PolicyDocument from "@/components/PolicyDocument";
import { pageMetadata } from "@/lib/metadata";

const privacySections = [
  {
    id: "collection",
    title: "1. Information We Collect",
    items: [
      "Name & Contact Details",
      "Phone Number & Communication Preferences",
      "Real-time and Background Location Data (Drivers only)",
      "Pickup and Drop-off Locations",
      "Scheduling & Billing Information",
      "Device Information & Usage Logs",
      "Customer Support interaction data",
    ],
  },
  {
    id: "location",
    title: "2. Location Data Disclosure",
    content:
      "To support our Non-Emergency Medical Transportation (NEMT) services, our application collects and processes location data.",
    subsections: [
      {
        subtitle: "Driver Location Tracking:",
        items: [
          "We collect precise location data of drivers to track active NEMT trips.",
          "Location is collected in the background to ensure continuous tracking even if the app is minimized/in the background.",
          "This data is used to provide real-time updates to dispatchers and healthcare facilities.",
          "Location tracking is only active during scheduled shifts and assigned trips.",
        ],
      },
    ],
    note: "Sensitive location data is never shared with third parties for marketing purposes and is strictly used for operational safety and logistics ONLY.",
  },
  {
    id: "usage",
    title: "3. How We Use Your Information",
    items: [
      "Process and manage NEMT trip assignments",
      "Monitor driver progress for safety and efficiency",
      "Confirm and update ride schedules",
      "Send SMS notifications about pickups/delays",
      "Process payments and billing accurately",
      "Improve customer experience & safety metrics",
      "Maintain compliance with healthcare transportation regulations",
    ],
  },
  {
    id: "sharing",
    title: "4. Who We Share Information With",
    content:
      "We do not sell or share your personal information with third parties for marketing purposes.",
    subsections: [
      {
        subtitle: "We share only with:",
        items: [
          "Secure service providers (e.g., payment processors, map services)",
          "Government & Healthcare agencies (when legally required for compliance)",
          "Staff members essential for ride performance and safety",
        ],
      },
    ],
    note: "SMS consent and precise location data are not shared with third-party affiliates for promotional purposes.",
  },
  {
    id: "sms",
    title: "5. SMS Communication Policy",
    content:
      "By providing your phone number, you agree to receive SMS regarding confirmations, schedule changes, and alerts.",
    note: "You may opt out at any time by replying STOP. Your SMS consent is used solely for Future Transportation LLC communication.",
  },
  {
    id: "protection",
    title: "6. Data Protection",
    content:
      "We take rigorous administrative, technical, and physical measures to protect your personal information, especially sensitive location and health-related data, from unauthorized access or misuse.",
  },
  {
    id: "rights",
    title: "7. Your Rights",
    items: [
      "Update or correct your personal information",
      "Access the personal data we hold about you",
      "Opt out of background location tracking (may affect driver functionality)",
      "Request deletion (subject to legal/operational requirements)",
    ],
  },
  {
    id: "contact",
    title: "8. Contact Us",
    content:
      "If you have questions about our Location Data practices or this Privacy Policy, please reach out to our team:",
    contact: true,
  },
];

export const metadata = pageMetadata(
  "/privacy-policy",
  "Privacy Policy",
  "Learn how Future Transportation collects, uses and protects personal information, including driver location data, trip details and SMS consent.",
);

export default function PrivacyPolicyPage() {
  return (
    <PolicyDocument
      title="Privacy Policy"
      summary="We are committed to protecting your data and your privacy."
      updated="April 19, 2026"
      introduction="This Privacy Policy explains what personal information we collect, how we use it, and how we protect your data. By using our services, website, or SMS communication, you agree to the terms of this policy."
      sections={privacySections}
    />
  );
}
