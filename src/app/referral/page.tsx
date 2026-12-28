import Jotform from "@/components/Jotform";
import { officeHours, pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/referral",
  "Twin Cities Transportation Referral",
  "Refer a client for non-emergency medical or waiver transportation in the Twin Cities. Submit the intake form online or call our team for help.",
);

export default function ReferralPage() {
  return (
    <main id="main">
      <header className="bg-ivory">
        <div className="wrap py-12 md:py-16">
          <h1 className="section-title">Make a referral</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-text-muted">
            Request non-emergency medical or waiver transportation in the Twin Cities. Include the
            rider’s details and your contact information so our team can follow up with you.
          </p>
          <p className="mt-5 font-medium">
            To refer by phone or confirm coverage, call{" "}
            <a
              href="tel:6128889966"
              className="whitespace-nowrap text-cobalt underline underline-offset-4"
            >
              (612) 888-9966
            </a>
            .
          </p>
        </div>
      </header>

      <div className="wrap grid gap-12 py-12 lg:grid-cols-[2fr_1fr] lg:py-16">
        <Jotform
          id="referral-form"
          title="Referral Form"
          src="https://form.jotform.com/253155445484057"
        />
        <aside className="max-w-prose">
          <h2 className="text-2xl font-semibold tracking-tight">What happens next?</h2>
          <div className="mt-5 space-y-5 text-lg leading-relaxed text-text-muted">
            <p>
              We review most referrals within 24 hours. Our team works with case managers, social
              workers and families to coordinate each rider’s trips.
            </p>
            <p>
              We can help with Minnesota home and community-based waiver programs, including EW,
              CADI and TBI.
            </p>
            <p className="border-t border-border pt-5">
              For urgent requests, call us any day from {officeHours.label}
            </p>
          </div>
        </aside>
      </div>
    </main>
  );
}
