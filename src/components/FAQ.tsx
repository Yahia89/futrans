import { ArrowRightIcon, PlusIcon } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

const faqs = [
  {
    question: "Do you provide wheelchair-accessible transportation?",
    answer:
      "Yes. We have both standard and wheelchair-accessible vehicles. Please tell us what equipment you use when you request a ride.",
  },
  {
    question: "What areas do you serve?",
    answer:
      "We serve the seven-county Twin Cities metro. Call us with the pickup address and destination to confirm coverage.",
  },
  {
    question: "What types of trips can I schedule?",
    answer:
      "We provide rides to medical appointments, day programs, work, community activities and other approved waiver destinations. Tell us if you need pickup alerts for your work schedule.",
  },
  {
    question: "How do I request services?",
    answer: (
      <>
        You or your case manager can{" "}
        <Link href="/referral" className="underline underline-offset-4">
          submit a referral online
        </Link>{" "}
        or call{" "}
        <a className="whitespace-nowrap underline underline-offset-4" href="tel:6128889966">
          (612) 888-9966
        </a>
        .
      </>
    ),
  },
  {
    question: "Which waiver programs do you work with?",
    answer:
      "We work with all major Minnesota waiver programs, including CADI, BI, EW and DD. Your case manager can confirm which trips your plan covers.",
  },
  {
    question: "How far in advance should I schedule a trip?",
    answer:
      "Please send your schedule 24–48 hours in advance. Call for last-minute requests. Same-day service depends on availability.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="wrap grid gap-8 py-16 lg:grid-cols-[2fr_3fr] lg:gap-20 lg:py-24">
      <div>
        <h2 className="section-title">Frequently asked questions</h2>
        <a href="#contact" className="text-link mt-4 text-cobalt">
          Contact our team <ArrowRightIcon aria-hidden size={19} />
        </a>
      </div>
      <div className="border-t border-border">
        {faqs.map(({ question, answer }, index) => (
          <details
            key={question}
            name="faqs"
            open={index === 0}
            className="group border-b border-border"
          >
            <summary className="flex list-none items-center justify-between gap-4 py-5 text-lg font-medium md:text-xl">
              {question}
              <PlusIcon
                aria-hidden
                size={22}
                className="shrink-0 text-cobalt group-open:rotate-45"
              />
            </summary>
            <p className="max-w-prose pb-6 pr-8 text-lg leading-relaxed text-text-muted">
              {answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
