import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";

export default function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="wrap grid gap-10 py-16 lg:grid-cols-[2fr_3fr] lg:gap-20 lg:py-24"
    >
      <div>
        <p className="eyebrow mb-4">How it works</p>
        <h2 className="section-title">Arranging your first ride</h2>
        <Link className="button mt-7" href="/referral">
          Make a referral <ArrowRightIcon aria-hidden size={20} />
        </Link>
      </div>
      <ol className="space-y-7">
        {[
          [
            "Send a referral",
            "You, a family member or your case manager can fill out the referral form. Tell us where you need to go and what support you need.",
          ],
          [
            "Confirm your provider",
            "If you use a waiver, ask your care coordinator to add Future Transportation to your approved provider list.",
          ],
          [
            "Schedule your ride",
            "Call us 24–48 hours before your trip to arrange pickup. For a last-minute request, call to check availability.",
          ],
        ].map(([title, text], index) => (
          <li key={title} className="flex gap-5 sm:gap-7">
            <span
              aria-hidden="true"
              className="grid size-11 shrink-0 place-items-center rounded-full border border-periwinkle text-lg font-semibold text-cobalt"
            >
              {index + 1}
            </span>
            <div>
              <h3 className="text-2xl font-semibold tracking-tight">{title}</h3>
              <p className="mt-1 text-lg leading-relaxed text-text-muted">{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
