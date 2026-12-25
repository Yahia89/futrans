import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";

export default function CTA() {
  return (
    <section id="referral" className="bg-navy text-white">
      <div className="wrap grid divide-y divide-white/25 py-4 md:grid-cols-2 md:divide-x md:divide-y-0 md:py-12">
        {[
          ["Referring a rider?", "Start a referral", "/referral"],
          ["Interested in driving?", "Apply to join our team", "/career"],
        ].map(([title, label, href]) => (
          <div key={href} className="py-7 md:py-2 md:last:pl-[5vw]">
            <h2 className="text-3xl font-medium tracking-tight lg:text-4xl">{title}</h2>
            <Link href={href} className="text-link mt-2 text-lg">
              {label}{" "}
              <ArrowRightIcon aria-hidden size={21} className="text-tangerine" weight="bold" />
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
