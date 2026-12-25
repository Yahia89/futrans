import Link from "next/link";
import Image from "next/image";
import { PhoneCallIcon } from "@phosphor-icons/react/dist/ssr";
import MobileMenu from "./MobileMenu";
import StoreBadges from "./StoreBadges";

const links = [
  ["Services", "/#services"],
  ["About", "/#about"],
  ["Mobile app", "/#app"],
  ["Referrals", "/referral"],
  ["Careers", "/career"],
  ["Contact", "/#contact"],
];

function Navigation() {
  return (
    <nav
      aria-label="Main"
      className="site-nav flex flex-col py-4 text-xl font-medium lg:flex-row lg:items-center lg:gap-[clamp(1.25rem,2.2vw,2.5rem)] lg:py-0 lg:text-base"
    >
      {links.map(([label, href]) => (
        <Link key={href} href={href} prefetch={false} className="py-2.5">
          {label}
        </Link>
      ))}
    </nav>
  );
}

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-navy/10 bg-white">
      <div className="wrap flex h-[calc(var(--header-height)-1px)] items-center justify-between">
        <Link href="/" aria-label="Future Transportation home">
          <Image
            src="/horizon/future-transportation-header.webp"
            alt="Future Transportation"
            width={960}
            height={258}
            sizes="(min-width: 1024px) 222px, 190px"
            loading="eager"
            className="h-auto w-[min(50vw,12rem)] lg:w-[clamp(12rem,16vw,14.5rem)]"
          />
        </Link>
        <div className="hidden lg:block">
          <Navigation />
        </div>
        <div className="flex items-center gap-2 sm:gap-5">
          <a
            href="tel:6128889966"
            aria-label="Call (612) 888-9966"
            className="button min-h-11 px-3 py-2.5 sm:px-5"
          >
            <PhoneCallIcon aria-hidden weight="fill" size={18} />
            <span className="hidden sm:inline">(612) 888-9966</span>
          </a>
          <MobileMenu>
            <Navigation />
            <a className="text-link mb-5" href="tel:6128889966">
              <PhoneCallIcon aria-hidden size={20} /> (612) 888-9966
            </a>
            <StoreBadges />
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}
