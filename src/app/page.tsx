import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Mission from "@/components/Mission";
import HowItWorks from "@/components/HowItWorks";
import AppShowcase from "@/components/AppShowcase";
import FAQ from "@/components/FAQ";
import CTA from "@/components/CTA";
import { business, pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/",
  "Twin Cities NEMT & Waiver Rides",
  "Arrange wheelchair-accessible, non-emergency medical and waiver transportation across the seven-county Twin Cities metro. Make a referral or call to book a ride.",
);

export default function Home() {
  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(business).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <Services />
      <Mission />
      <HowItWorks />
      <AppShowcase />
      <FAQ />
      <CTA />
    </main>
  );
}
