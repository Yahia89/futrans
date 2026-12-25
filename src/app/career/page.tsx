import Jotform from "@/components/Jotform";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  "/career",
  "Transportation Jobs in the Twin Cities",
  "Apply to work with Future Transportation in the Twin Cities. Review driver and office staff policies, learn about training and submit your application online.",
);

export default function CareerPage() {
  return (
    <main id="main">
      <header className="bg-ivory">
        <div className="wrap py-12 md:py-16">
          <h1 className="section-title">Careers at Future Transportation</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-text-muted">
            Help Twin Cities riders get to appointments, work and day programs. We offer competitive
            pay, regular hours, training and opportunities to grow with our team.
          </p>
        </div>
      </header>

      <div className="wrap grid gap-12 py-12 lg:grid-cols-[2fr_1fr] lg:py-16">
        <aside className="max-w-prose lg:col-start-2 lg:row-start-1">
          <h2 className="text-2xl font-semibold tracking-tight">Before you apply</h2>
          <p className="mt-5 text-lg leading-relaxed text-text-muted">
            Please review these policies before submitting your application. We give priority to
            online applications.
          </p>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 font-medium text-cobalt underline-offset-4">
            <a
              href="https://futuretransportion.pages.dev/Driver%20Policy.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Driver Policy (PDF)
            </a>
            <a
              href="https://futuretransportion.pages.dev/Office%20Staff%20Policy.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="underline"
            >
              Office Staff Policy (PDF)
            </a>
          </div>
          <h2 className="mt-8 border-t border-border pt-6 text-xl font-semibold">
            Other ways to apply
          </h2>
          <div className="mt-3 flex flex-wrap gap-x-6 gap-y-3 font-medium text-cobalt underline-offset-4">
            <a href="mailto:info@futrans.us" className="underline">
              info@futrans.us
            </a>
            <a href="tel:6128889966" className="underline">
              (612) 888-9966
            </a>
          </div>
        </aside>
        <Jotform
          id="apply"
          title="Career Application Form"
          src="https://form.jotform.com/253218022551144"
        />
      </div>
    </main>
  );
}
