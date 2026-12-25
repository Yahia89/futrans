import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import AppScreens from "./AppScreens";
import StoreBadges from "./StoreBadges";

export default function AppShowcase() {
  return (
    <section id="app" className="bg-surface-muted">
      <div className="wrap grid items-center gap-10 py-14 md:grid-cols-2 lg:gap-20 lg:py-18">
        <div className="md:order-last">
          <p className="eyebrow mb-4">Mobile app</p>
          <h2 className="section-title">For our drivers</h2>
          <p className="mt-5 mb-7 max-w-lg text-lg leading-relaxed text-text-muted">
            Check your trip schedule, get live route updates and confirm pickups and drop-offs.
            Collect a rider’s signature right from your phone when a trip ends.
          </p>
          <StoreBadges />
          <Link href="/career" className="text-link mt-6 text-cobalt">
            Explore driving jobs <ArrowRightIcon aria-hidden size={19} />
          </Link>
        </div>
        <AppScreens />
      </div>
    </section>
  );
}
